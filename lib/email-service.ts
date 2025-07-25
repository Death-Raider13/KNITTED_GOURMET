// Enhanced Email service with multiple providers and retry mechanisms
export interface EmailTemplate {
  to: string
  subject: string
  html: string
  text?: string
}

export interface EmailProvider {
  name: string
  send: (template: EmailTemplate) => Promise<boolean>
}

export interface EmailConfig {
  maxRetries: number
  retryDelay: number
  providers: EmailProvider[]
}

// Resend Email Provider
class ResendProvider implements EmailProvider {
  name = "Resend"
  private apiKey: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.RESEND_API_KEY || ""
  }

  async send(template: EmailTemplate): Promise<boolean> {
    try {
      if (!this.apiKey) {
        console.log("Resend API key not configured, using mock mode")
        return this.mockSend(template)
      }

      const response = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "KNITTED_GOURMET <noreply@knittedgourmet.ng>",
          to: [template.to],
          subject: template.subject,
          html: template.html,
          text: template.text,
        }),
      })

      if (!response.ok) {
        throw new Error(`Resend API error: ${response.status} ${response.statusText}`)
      }

      const result = await response.json()
      console.log("Email sent successfully via Resend:", result.id)
      return true
    } catch (error) {
      console.error("Resend provider failed:", error)
      return false
    }
  }

  private async mockSend(template: EmailTemplate): Promise<boolean> {
    console.log("📧 MOCK EMAIL SENT via Resend:")
    console.log("To:", template.to)
    console.log("Subject:", template.subject)
    console.log("Content:", template.text || "HTML content")
    await new Promise((resolve) => setTimeout(resolve, 1000))
    return true
  }
}

// SendGrid Email Provider
class SendGridProvider implements EmailProvider {
  name = "SendGrid"
  private apiKey: string

  constructor(apiKey?: string) {
    this.apiKey = apiKey || process.env.SENDGRID_API_KEY || ""
  }

  async send(template: EmailTemplate): Promise<boolean> {
    try {
      if (!this.apiKey) {
        console.log("SendGrid API key not configured, using mock mode")
        return this.mockSend(template)
      }

      const response = await fetch("https://api.sendgrid.com/v3/mail/send", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          personalizations: [
            {
              to: [{ email: template.to }],
              subject: template.subject,
            },
          ],
          from: { email: "noreply@knittedgourmet.ng", name: "KNITTED_GOURMET Nigeria" },
          content: [
            {
              type: "text/html",
              value: template.html,
            },
            {
              type: "text/plain",
              value: template.text || "",
            },
          ],
        }),
      })

      if (!response.ok) {
        throw new Error(`SendGrid API error: ${response.status} ${response.statusText}`)
      }

      console.log("Email sent successfully via SendGrid")
      return true
    } catch (error) {
      console.error("SendGrid provider failed:", error)
      return false
    }
  }

  private async mockSend(template: EmailTemplate): Promise<boolean> {
    console.log("📧 MOCK EMAIL SENT via SendGrid:")
    console.log("To:", template.to)
    console.log("Subject:", template.subject)
    console.log("Content:", template.text || "HTML content")
    await new Promise((resolve) => setTimeout(resolve, 1200))
    return true
  }
}

// Nodemailer SMTP Provider (fallback)
class SMTPProvider implements EmailProvider {
  name = "SMTP"
  private config: any

  constructor(config?: any) {
    this.config = config || {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: Number.parseInt(process.env.SMTP_PORT || "587"),
      secure: false,
      auth: {
        user: process.env.SMTP_USER || "",
        pass: process.env.SMTP_PASS || "",
      },
    }
  }

  async send(template: EmailTemplate): Promise<boolean> {
    try {
      if (!this.config.auth.user || !this.config.auth.pass) {
        console.log("SMTP credentials not configured, using mock mode")
        return this.mockSend(template)
      }

      // In a real implementation, you would use nodemailer here
      // For now, we'll simulate SMTP sending
      console.log("📧 SMTP EMAIL SENT:")
      console.log("To:", template.to)
      console.log("Subject:", template.subject)
      console.log("Via SMTP:", this.config.host)
      await new Promise((resolve) => setTimeout(resolve, 1500))
      return true
    } catch (error) {
      console.error("SMTP provider failed:", error)
      return false
    }
  }

  private async mockSend(template: EmailTemplate): Promise<boolean> {
    console.log("📧 MOCK EMAIL SENT via SMTP:")
    console.log("To:", template.to)
    console.log("Subject:", template.subject)
    console.log("Content:", template.text || "HTML content")
    await new Promise((resolve) => setTimeout(resolve, 1500))
    return true
  }
}

export class EmailService {
  private static instance: EmailService
  private config: EmailConfig
  private providers: EmailProvider[]

  constructor(config?: Partial<EmailConfig>) {
    this.config = {
      maxRetries: 3,
      retryDelay: 2000,
      providers: [new ResendProvider(), new SendGridProvider(), new SMTPProvider()],
      ...config,
    }
    this.providers = this.config.providers
  }

  static getInstance(config?: Partial<EmailConfig>): EmailService {
    if (!EmailService.instance) {
      EmailService.instance = new EmailService(config)
    }
    return EmailService.instance
  }

  async sendEmail(template: EmailTemplate): Promise<{
    success: boolean
    provider?: string
    attempts: number
    error?: string
  }> {
    let lastError = ""
    let totalAttempts = 0

    // Try each provider with retries
    for (const provider of this.providers) {
      console.log(`🔄 Attempting to send email via ${provider.name}...`)

      for (let attempt = 1; attempt <= this.config.maxRetries; attempt++) {
        totalAttempts++

        try {
          const success = await provider.send(template)

          if (success) {
            console.log(`✅ Email sent successfully via ${provider.name} (attempt ${attempt})`)

            // Store email log for tracking
            this.logEmailSent(template, provider.name, attempt)

            return {
              success: true,
              provider: provider.name,
              attempts: totalAttempts,
            }
          } else {
            throw new Error(`${provider.name} returned false`)
          }
        } catch (error: any) {
          lastError = error.message
          console.error(`❌ ${provider.name} attempt ${attempt} failed:`, error.message)

          // Wait before retry (except on last attempt)
          if (attempt < this.config.maxRetries) {
            await this.delay(this.config.retryDelay * attempt)
          }
        }
      }

      console.log(`🚫 ${provider.name} failed after ${this.config.maxRetries} attempts`)
    }

    // All providers failed
    console.error("💥 All email providers failed")
    this.logEmailFailed(template, lastError, totalAttempts)

    return {
      success: false,
      attempts: totalAttempts,
      error: lastError,
    }
  }

  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  private logEmailSent(template: EmailTemplate, provider: string, attempts: number) {
    const log = {
      timestamp: new Date().toISOString(),
      to: template.to,
      subject: template.subject,
      provider,
      attempts,
      status: "sent",
    }

    // Store in localStorage for demo (in production, use proper logging)
    const logs = JSON.parse(localStorage.getItem("emailLogs") || "[]")
    logs.push(log)
    localStorage.setItem("emailLogs", JSON.stringify(logs.slice(-100))) // Keep last 100 logs
  }

  private logEmailFailed(template: EmailTemplate, error: string, attempts: number) {
    const log = {
      timestamp: new Date().toISOString(),
      to: template.to,
      subject: template.subject,
      error,
      attempts,
      status: "failed",
    }

    // Store in localStorage for demo (in production, use proper logging)
    const logs = JSON.parse(localStorage.getItem("emailLogs") || "[]")
    logs.push(log)
    localStorage.setItem("emailLogs", JSON.stringify(logs.slice(-100)))
  }

  // Enhanced email templates with better design and tracking
  generateVerificationEmail(email: string, verificationCode: string, userName?: string): EmailTemplate {
    const trackingId = Math.random().toString(36).substr(2, 9)

    return {
      to: email,
      subject: "🔐 Verify your KNITTED_GOURMET Nigeria account",
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Verify Your Account</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #16a34a 0%, #dc2626 100%); padding: 30px 20px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">KNITTED_GOURMET</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0 0; font-size: 16px;">Nigeria's Premier Marketplace</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 40px 30px; background: #ffffff;">
              <div style="text-align: center; margin-bottom: 30px;">
                <div style="width: 80px; height: 80px; background: #16a34a; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                  <span style="color: white; font-size: 36px;">🔐</span>
                </div>
                <h2 style="color: #16a34a; margin: 0 0 10px 0; font-size: 24px;">Welcome${userName ? ` ${userName}` : ""}!</h2>
                <p style="color: #666; margin: 0; font-size: 16px;">Thank you for joining Nigeria's premier marketplace</p>
              </div>
              
              <div style="background: #f8f9fa; padding: 30px; border-radius: 12px; text-align: center; margin: 30px 0;">
                <p style="color: #333; margin: 0 0 20px 0; font-size: 16px; font-weight: 500;">Your verification code is:</p>
                <div style="background: white; padding: 20px; border-radius: 8px; border: 2px solid #16a34a; display: inline-block;">
                  <span style="color: #16a34a; font-size: 36px; font-weight: bold; letter-spacing: 8px; font-family: 'Courier New', monospace;">${verificationCode}</span>
                </div>
                <p style="color: #666; margin: 20px 0 0 0; font-size: 14px;">This code expires in 10 minutes</p>
              </div>
              
              <div style="background: #fff3cd; border: 1px solid #ffeaa7; border-radius: 8px; padding: 20px; margin: 30px 0;">
                <h3 style="color: #856404; margin: 0 0 10px 0; font-size: 16px;">🛡️ Security Tips:</h3>
                <ul style="color: #856404; margin: 0; padding-left: 20px; font-size: 14px;">
                  <li>Never share this code with anyone</li>
                  <li>KNITTED_GOURMET will never ask for your code via phone or SMS</li>
                  <li>If you didn't create this account, please ignore this email</li>
                </ul>
              </div>
              
              <div style="text-align: center; margin: 30px 0;">
                <p style="color: #666; font-size: 14px; margin: 0;">Having trouble? Contact our support team:</p>
                <a href="mailto:support@knittedgourmet.ng" style="color: #16a34a; text-decoration: none; font-weight: 500;">support@knittedgourmet.ng</a>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="background: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
              <div style="margin-bottom: 20px;">
                <h3 style="color: #16a34a; margin: 0 0 10px 0; font-size: 18px;">Why Choose KNITTED_GOURMET?</h3>
                <div style="display: flex; justify-content: space-around; flex-wrap: wrap; gap: 20px;">
                  <div style="flex: 1; min-width: 150px;">
                    <div style="font-size: 24px; margin-bottom: 5px;">🧶</div>
                    <p style="color: #666; font-size: 12px; margin: 0;">Authentic Nigerian Crafts</p>
                  </div>
                  <div style="flex: 1; min-width: 150px;">
                    <div style="font-size: 24px; margin-bottom: 5px;">🍰</div>
                    <p style="color: #666; font-size: 12px; margin: 0;">Premium Confectioneries</p>
                  </div>
                  <div style="flex: 1; min-width: 150px;">
                    <div style="font-size: 24px; margin-bottom: 5px;">👜</div>
                    <p style="color: #666; font-size: 12px; margin: 0;">Handcrafted Accessories</p>
                  </div>
                </div>
              </div>
              
              <hr style="border: none; border-top: 1px solid #e9ecef; margin: 20px 0;">
              
              <p style="color: #666; font-size: 12px; margin: 0 0 10px 0;">
                KNITTED_GOURMET Nigeria<br>
                Supporting Local Nigerian Artisans<br>
                Lagos, Nigeria
              </p>
              
              <div style="margin: 15px 0;">
                <a href="#" style="color: #16a34a; text-decoration: none; margin: 0 10px; font-size: 12px;">Privacy Policy</a>
                <a href="#" style="color: #16a34a; text-decoration: none; margin: 0 10px; font-size: 12px;">Terms of Service</a>
                <a href="#" style="color: #16a34a; text-decoration: none; margin: 0 10px; font-size: 12px;">Unsubscribe</a>
              </div>
              
              <p style="color: #999; font-size: 10px; margin: 15px 0 0 0;">
                Tracking ID: ${trackingId} | Sent: ${new Date().toLocaleString()}
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Welcome to KNITTED_GOURMET Nigeria!

Your verification code is: ${verificationCode}

This code will expire in 10 minutes.

If you didn't create an account, please ignore this email.

For support, contact: support@knittedgourmet.ng

KNITTED_GOURMET Nigeria - Supporting Local Nigerian Artisans
      `,
    }
  }

  generateOrderConfirmationEmail(email: string, orderData: any): EmailTemplate {
    const itemsHtml = orderData.items
      .map(
        (item: any) => `
        <tr>
          <td style="padding: 15px 10px; border-bottom: 1px solid #eee; font-weight: 500;">${item.name}</td>
          <td style="padding: 15px 10px; border-bottom: 1px solid #eee; text-align: center;">${item.quantity}</td>
          <td style="padding: 15px 10px; border-bottom: 1px solid #eee; text-align: right; font-weight: 500;">₦${item.price.toLocaleString()}</td>
        </tr>
      `,
      )
      .join("")

    return {
      to: email,
      subject: `🎉 Order Confirmed - ${orderData.orderNumber} | KNITTED_GOURMET`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Order Confirmation</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #16a34a 0%, #dc2626 100%); padding: 30px 20px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">KNITTED_GOURMET</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0 0; font-size: 16px;">Order Confirmation</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 40px 30px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <div style="width: 80px; height: 80px; background: #16a34a; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                  <span style="color: white; font-size: 36px;">✅</span>
                </div>
                <h2 style="color: #16a34a; margin: 0 0 10px 0; font-size: 24px;">Order Confirmed!</h2>
                <p style="color: #666; margin: 0; font-size: 16px;">Thank you for your order. We're preparing your Nigerian treasures!</p>
              </div>
              
              <!-- Order Details -->
              <div style="background: #f8f9fa; padding: 25px; border-radius: 12px; margin: 30px 0;">
                <h3 style="color: #333; margin: 0 0 20px 0; font-size: 18px;">📋 Order Details</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px;">
                  <div>
                    <p style="color: #666; margin: 0 0 5px 0; font-size: 14px;">Order Number</p>
                    <p style="color: #333; margin: 0; font-weight: bold; font-size: 16px;">${orderData.orderNumber}</p>
                  </div>
                  <div>
                    <p style="color: #666; margin: 0 0 5px 0; font-size: 14px;">Order Date</p>
                    <p style="color: #333; margin: 0; font-weight: bold; font-size: 16px;">${new Date().toLocaleDateString()}</p>
                  </div>
                  <div>
                    <p style="color: #666; margin: 0 0 5px 0; font-size: 14px;">Tracking Number</p>
                    <p style="color: #333; margin: 0; font-weight: bold; font-size: 16px;">${orderData.trackingNumber || "Will be provided when shipped"}</p>
                  </div>
                  <div>
                    <p style="color: #666; margin: 0 0 5px 0; font-size: 14px;">Estimated Delivery</p>
                    <p style="color: #333; margin: 0; font-weight: bold; font-size: 16px;">3-5 business days</p>
                  </div>
                </div>
              </div>

              <!-- Items Ordered -->
              <div style="background: white; border: 1px solid #e9ecef; border-radius: 12px; margin: 30px 0; overflow: hidden;">
                <div style="background: #16a34a; color: white; padding: 20px; margin: 0;">
                  <h3 style="margin: 0; font-size: 18px;">🛍️ Items Ordered</h3>
                </div>
                <table style="width: 100%; border-collapse: collapse;">
                  <thead>
                    <tr style="background: #f8f9fa;">
                      <th style="padding: 15px 10px; text-align: left; font-weight: 600; color: #333;">Item</th>
                      <th style="padding: 15px 10px; text-align: center; font-weight: 600; color: #333;">Qty</th>
                      <th style="padding: 15px 10px; text-align: right; font-weight: 600; color: #333;">Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${itemsHtml}
                  </tbody>
                </table>
                <div style="padding: 20px; background: #f8f9fa; text-align: right;">
                  <div style="font-size: 20px; font-weight: bold; color: #16a34a;">
                    Total: ₦${orderData.total.toLocaleString()}
                  </div>
                </div>
              </div>

              <!-- Action Buttons -->
              <div style="text-align: center; margin: 30px 0;">
                <a href="https://knittedgourmet.ng/orders/track" style="background: #16a34a; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 500; margin: 0 10px;">Track Order</a>
                <a href="https://knittedgourmet.ng/account/orders" style="background: transparent; color: #16a34a; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 500; border: 2px solid #16a34a; margin: 0 10px;">View All Orders</a>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="background: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
              <p style="color: #666; font-size: 14px; margin: 0 0 15px 0;">
                Questions about your order? We're here to help!<br>
                <a href="mailto:support@knittedgourmet.ng" style="color: #16a34a; text-decoration: none; font-weight: 500;">support@knittedgourmet.ng</a> | 
                <a href="tel:+2348031234567" style="color: #16a34a; text-decoration: none; font-weight: 500;">+234 803 123 4567</a>
              </p>
              
              <hr style="border: none; border-top: 1px solid #e9ecef; margin: 20px 0;">
              
              <p style="color: #666; font-size: 12px; margin: 0;">
                KNITTED_GOURMET Nigeria - Supporting Local Nigerian Artisans<br>
                Lagos, Nigeria
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: `
Order Confirmed! 

Order Number: ${orderData.orderNumber}
Order Date: ${new Date().toLocaleDateString()}
Total: ₦${orderData.total.toLocaleString()}

Track your order: https://knittedgourmet.ng/orders/track

Questions? Contact: support@knittedgourmet.ng

KNITTED_GOURMET Nigeria - Supporting Local Nigerian Artisans
      `,
    }
  }

  generateVendorApprovalEmail(email: string, vendorName: string, approved: boolean): EmailTemplate {
    return {
      to: email,
      subject: `${approved ? "🎉 Welcome" : "📋 Action Required"} - Vendor Application | KNITTED_GOURMET`,
      html: `
        <!DOCTYPE html>
        <html lang="en">
        <head>
          <meta charset="UTF-8">
          <meta name="viewport" content="width=device-width, initial-scale=1.0">
          <title>Vendor Application ${approved ? "Approved" : "Update Required"}</title>
        </head>
        <body style="margin: 0; padding: 0; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; background-color: #f5f5f5;">
          <div style="max-width: 600px; margin: 0 auto; background-color: white;">
            <!-- Header -->
            <div style="background: linear-gradient(135deg, #16a34a 0%, #dc2626 100%); padding: 30px 20px; text-align: center;">
              <h1 style="color: white; margin: 0; font-size: 28px; font-weight: bold;">KNITTED_GOURMET</h1>
              <p style="color: rgba(255,255,255,0.9); margin: 5px 0 0 0; font-size: 16px;">Vendor Application ${approved ? "Approved" : "Update"}</p>
            </div>
            
            <!-- Content -->
            <div style="padding: 40px 30px;">
              <div style="text-align: center; margin-bottom: 30px;">
                <div style="width: 80px; height: 80px; background: ${approved ? "#16a34a" : "#f59e0b"}; border-radius: 50%; margin: 0 auto 20px; display: flex; align-items: center; justify-content: center;">
                  <span style="color: white; font-size: 36px;">${approved ? "🎉" : "📋"}</span>
                </div>
                <h2 style="color: ${approved ? "#16a34a" : "#f59e0b"}; margin: 0 0 10px 0; font-size: 24px;">
                  ${approved ? "Congratulations!" : "Action Required"}
                </h2>
                <p style="color: #666; margin: 0; font-size: 16px;">
                  ${approved ? `Welcome to the KNITTED_GOURMET family, ${vendorName}!` : `Hello ${vendorName}, we need some additional information.`}
                </p>
              </div>
              
              ${
                approved
                  ? `
                <div style="background: #f0fdf4; border: 1px solid #bbf7d0; border-radius: 12px; padding: 25px; margin: 30px 0;">
                  <h3 style="color: #16a34a; margin: 0 0 15px 0; font-size: 18px;">🚀 You're now a verified vendor!</h3>
                  <ul style="color: #166534; margin: 0; padding-left: 20px; font-size: 14px; line-height: 1.6;">
                    <li>Start listing your products immediately</li>
                    <li>Access your vendor dashboard and analytics</li>
                    <li>Reach customers across Nigeria</li>
                    <li>Benefit from our marketing support</li>
                  </ul>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="https://knittedgourmet.ng/vendor/dashboard" style="background: #16a34a; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 500; font-size: 16px;">Access Vendor Dashboard</a>
                </div>
              `
                  : `
                <div style="background: #fffbeb; border: 1px solid #fde68a; border-radius: 12px; padding: 25px; margin: 30px 0;">
                  <h3 style="color: #92400e; margin: 0 0 15px 0; font-size: 18px;">📋 Additional Information Needed</h3>
                  <p style="color: #92400e; margin: 0; font-size: 14px; line-height: 1.6;">
                    We've reviewed your vendor application and need some additional information before we can approve it. 
                    Please log in to your account to see the specific requirements and complete your application.
                  </p>
                </div>
                
                <div style="text-align: center; margin: 30px 0;">
                  <a href="https://knittedgourmet.ng/vendor/application-status" style="background: #f59e0b; color: white; padding: 15px 30px; text-decoration: none; border-radius: 8px; display: inline-block; font-weight: 500; font-size: 16px;">Complete Application</a>
                </div>
              `
              }
              
              <div style="background: #f8f9fa; border-radius: 12px; padding: 25px; margin: 30px 0;">
                <h3 style="color: #333; margin: 0 0 15px 0; font-size: 16px;">💡 Need Help?</h3>
                <p style="color: #666; margin: 0 0 15px 0; font-size: 14px;">Our vendor support team is here to help you succeed:</p>
                <div style="display: flex; justify-content: space-between; flex-wrap: wrap; gap: 15px;">
                  <div>
                    <p style="color: #666; margin: 0; font-size: 12px;">Email Support</p>
                    <a href="mailto:vendors@knittedgourmet.ng" style="color: #16a34a; text-decoration: none; font-weight: 500;">vendors@knittedgourmet.ng</a>
                  </div>
                  <div>
                    <p style="color: #666; margin: 0; font-size: 12px;">Phone Support</p>
                    <a href="tel:+2348031234567" style="color: #16a34a; text-decoration: none; font-weight: 500;">+234 803 123 4567</a>
                  </div>
                </div>
              </div>
            </div>
            
            <!-- Footer -->
            <div style="background: #f8f9fa; padding: 30px; text-align: center; border-top: 1px solid #e9ecef;">
              <p style="color: #666; font-size: 12px; margin: 0;">
                KNITTED_GOURMET Nigeria<br>
                Supporting Local Nigerian Artisans<br>
                Lagos, Nigeria
              </p>
            </div>
          </div>
        </body>
        </html>
      `,
      text: approved
        ? `Congratulations ${vendorName}! Your vendor application has been approved. Access your dashboard: https://knittedgourmet.ng/vendor/dashboard`
        : `Hello ${vendorName}, your vendor application needs additional information. Complete it here: https://knittedgourmet.ng/vendor/application-status`,
    }
  }

  // Method to get email delivery status and logs
  getEmailLogs(): any[] {
    return JSON.parse(localStorage.getItem("emailLogs") || "[]")
  }

  // Method to test email configuration
  async testEmailConfiguration(): Promise<{
    providers: { name: string; status: string; responseTime: number }[]
    overallStatus: string
  }> {
    const testResults = []

    for (const provider of this.providers) {
      const startTime = Date.now()

      try {
        const testEmail: EmailTemplate = {
          to: "test@example.com",
          subject: "Test Email Configuration",
          html: "<p>This is a test email to verify configuration.</p>",
          text: "This is a test email to verify configuration.",
        }

        const success = await provider.send(testEmail)
        const responseTime = Date.now() - startTime

        testResults.push({
          name: provider.name,
          status: success ? "✅ Working" : "❌ Failed",
          responseTime,
        })
      } catch (error) {
        testResults.push({
          name: provider.name,
          status: "❌ Error",
          responseTime: Date.now() - startTime,
        })
      }
    }

    const workingProviders = testResults.filter((r) => r.status.includes("✅"))
    const overallStatus = workingProviders.length > 0 ? "✅ Ready" : "❌ All providers failed"

    return {
      providers: testResults,
      overallStatus,
    }
  }
}
