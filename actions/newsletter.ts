"use server"

import { EmailService } from "@/lib/email-service"

export async function subscribeToNewsletter(formData: FormData) {
  const email = formData.get("email") as string

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { success: false, message: "Invalid email address." }
  }

  try {
    // In a real application, you would save this email to a database
    console.log(`Newsletter subscription attempt for: ${email}`)

    // Simulate sending a confirmation email
    const emailService = EmailService.getInstance()
    const emailContent = {
      to: email,
      subject: "Welcome to the KNITTED_GOURMET Newsletter!",
      html: `
        <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #333;">
          <div style="max-width: 600px; margin: 0 auto; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <div style="text-align: center; margin-bottom: 20px;">
              <img src="${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}/knitted-gourmet-logo.png" alt="KNITTED_GOURMET Logo" style="max-width: 150px;">
            </div>
            <h2 style="color: #4CAF50;">Hello,</h2>
            <p>Thank you for subscribing to the KNITTED_GOURMET newsletter! You'll now receive updates on our latest products, special offers, and news.</p>
            <p>We're excited to have you with us!</p>
            <p>Best regards,<br>The KNITTED_GOURMET Team</p>
            <hr style="border: none; border-top: 1px solid #eee; margin-top: 20px;">
            <p style="text-align: center; font-size: 12px; color: #888;">
              KNITTED_GOURMET Nigeria | Your destination for Nigerian confectioneries, crocheted bags, clothing, and accessories
            </p>
          </div>
        </div>
      `,
      text: `Hello,\n\nThank you for subscribing to the KNITTED_GOURMET newsletter! You'll now receive updates on our latest products, special offers, and news.\n\nWe're excited to have you with us!\n\nBest regards,\nThe KNITTED_GOURMET Team`,
    }

    const emailResult = await emailService.sendEmail(emailContent)

    if (emailResult.success) {
      console.log(`Newsletter confirmation email sent to ${email} via ${emailResult.provider}`)
      return { success: true, message: "Successfully subscribed! Check your email for a confirmation." }
    } else {
      console.error(`Failed to send newsletter confirmation email to ${email}: ${emailResult.error}`)
      return { success: false, message: emailResult.error || "Failed to subscribe. Please try again later." }
    }
  } catch (error: any) {
    console.error("Error subscribing to newsletter:", error)
    return { success: false, message: "An unexpected error occurred during subscription." }
  }
}
