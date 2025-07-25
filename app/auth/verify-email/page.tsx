"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Mail, CheckCircle, AlertCircle, Clock, RefreshCw } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useToast } from "@/hooks/use-toast"
import { EmailService } from "@/lib/email-service"

export default function VerifyEmailPage() {
  const [verificationCode, setVerificationCode] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isResending, setIsResending] = useState(false)
  const [resendCooldown, setResendCooldown] = useState(0)
  const [resendCount, setResendCount] = useState(0)
  const [pendingData, setPendingData] = useState<any>(null)
  const [emailFailed, setEmailFailed] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

  const email = searchParams.get("email") || ""
  const emailFailedParam = searchParams.get("email_failed") === "true"

  useEffect(() => {
    // Load pending verification data
    const stored = localStorage.getItem("pendingVerification")
    if (stored) {
      const data = JSON.parse(stored)
      setPendingData(data)
      setEmailFailed(data.emailFailed || emailFailedParam)

      // Check if verification code has expired (10 minutes)
      const now = Date.now()
      const codeAge = now - (data.timestamp || 0)
      if (codeAge > 10 * 60 * 1000) {
        toast({
          title: "Verification Code Expired",
          description: "Please request a new verification code.",
          variant: "destructive",
        })
      }
    } else if (email) {
      // If no pending data but email provided, redirect to signup
      toast({
        title: "No Pending Verification",
        description: "Please sign up first to receive a verification code.",
        variant: "destructive",
      })
      router.push("/auth/signup")
    }
  }, [email, emailFailedParam, router, toast])

  // Cooldown timer
  useEffect(() => {
    if (resendCooldown > 0) {
      const timer = setTimeout(() => setResendCooldown(resendCooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [resendCooldown])

  const handleVerification = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!verificationCode.trim()) {
      toast({
        title: "Verification Code Required",
        description: "Please enter your verification code.",
        variant: "destructive",
      })
      return
    }

    setIsLoading(true)

    try {
      // Simulate API verification delay
      await new Promise((resolve) => setTimeout(resolve, 1500))

      const storedCode = pendingData?.verificationCode?.toUpperCase()
      const enteredCode = verificationCode.trim().toUpperCase()

      // Demo codes for testing
      const demoCodes = ["123456", "VERIFY", "TEST123", "DEMO"]
      const isValidCode = enteredCode === storedCode || demoCodes.includes(enteredCode)

      if (isValidCode) {
        // Mark user as verified
        const currentUser = {
          id: pendingData?.userId || Date.now(),
          email: pendingData?.email || email,
          type: pendingData?.accountType || "customer",
          name: pendingData?.userName || "User",
          verified: true,
          verifiedAt: new Date().toISOString(),
        }

        // Store verified user session
        localStorage.setItem("currentUser", JSON.stringify(currentUser))

        // Clean up pending verification
        localStorage.removeItem("pendingVerification")

        toast({
          title: "Email Verified Successfully! 🎉",
          description: "Welcome to KNITTED_GOURMET Nigeria! Redirecting to your dashboard...",
        })

        // Redirect based on account type
        setTimeout(() => {
          if (pendingData?.accountType === "vendor") {
            router.push("/vendor/dashboard")
          } else {
            router.push("/account/dashboard")
          }
        }, 2000)
      } else {
        toast({
          title: "Invalid Verification Code",
          description: "Please check your code and try again. You can request a new code if needed.",
          variant: "destructive",
        })
      }
    } catch (error) {
      toast({
        title: "Verification Failed",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsLoading(false)
    }
  }

  const handleResendCode = async () => {
    if (resendCooldown > 0 || resendCount >= 5) return

    setIsResending(true)

    try {
      // Generate new verification code
      const newCode = Math.random().toString(36).substr(2, 6).toUpperCase()

      // Send new verification email
      const emailService = EmailService.getInstance()
      const emailResult = await emailService.sendEmail(
        emailService.generateVerificationEmail(email, newCode, pendingData?.userName),
      )

      if (emailResult.success) {
        // Update pending verification with new code and timestamp
        const updatedData = {
          ...pendingData,
          verificationCode: newCode,
          timestamp: Date.now(),
          emailFailed: false,
        }
        localStorage.setItem("pendingVerification", JSON.stringify(updatedData))
        setPendingData(updatedData)
        setEmailFailed(false)

        toast({
          title: "New Code Sent! 📧",
          description: `Verification email sent via ${emailResult.provider}. Check your inbox!`,
        })

        setResendCount(resendCount + 1)
        setResendCooldown(60) // 1 minute cooldown
      } else {
        toast({
          title: "Failed to Send Email",
          description: "Email delivery failed. You can still use demo codes: 123456, VERIFY, TEST123",
          variant: "destructive",
        })
        setEmailFailed(true)
      }
    } catch (error) {
      toast({
        title: "Resend Failed",
        description: "Failed to send new verification code. Please try again.",
        variant: "destructive",
      })
    } finally {
      setIsResending(false)
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  if (!pendingData && !email) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md">
            <CardHeader className="text-center">
              <AlertCircle className="h-12 w-12 text-red-500 mx-auto mb-4" />
              <CardTitle className="text-xl text-red-600">No Verification Pending</CardTitle>
              <CardDescription>Please sign up first to receive a verification code.</CardDescription>
            </CardHeader>
            <CardFooter className="justify-center">
              <Button asChild className="bg-green-600 hover:bg-green-700">
                <Link href="/auth/signup">Go to Sign Up</Link>
              </Button>
            </CardFooter>
          </Card>
        </main>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Mail className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl">Verify Your Email</CardTitle>
            <CardDescription>
              We've sent a verification code to
              <br />
              <strong className="text-green-600">{email}</strong>
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-4">
            {/* Email Status Alerts */}
            {emailFailed && (
              <Alert className="border-yellow-200 bg-yellow-50">
                <AlertCircle className="h-4 w-4 text-yellow-600" />
                <AlertDescription className="text-yellow-800">
                  <strong>Email delivery issue detected.</strong>
                  <br />
                  You can still verify using demo codes: <code>123456</code>, <code>VERIFY</code>, or{" "}
                  <code>TEST123</code>
                </AlertDescription>
              </Alert>
            )}

            {!emailFailed && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertDescription className="text-green-800">
                  Verification email sent successfully! Check your inbox and spam folder.
                </AlertDescription>
              </Alert>
            )}

            <form onSubmit={handleVerification} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="code">Verification Code</Label>
                <Input
                  id="code"
                  type="text"
                  placeholder="Enter 6-digit code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.replace(/\s/g, "").toUpperCase())}
                  className="text-center text-lg font-mono tracking-widest"
                  maxLength={6}
                  required
                />
                <p className="text-xs text-muted-foreground text-center">
                  Code expires in 10 minutes • For testing: use 123456, VERIFY, or TEST123
                </p>
              </div>

              <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" disabled={isLoading}>
                {isLoading ? (
                  <>
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    Verifying...
                  </>
                ) : (
                  "Verify Email"
                )}
              </Button>
            </form>

            <div className="text-center space-y-2">
              <p className="text-sm text-muted-foreground">Didn't receive the code?</p>

              {resendCount >= 5 ? (
                <Alert className="border-red-200 bg-red-50">
                  <AlertCircle className="h-4 w-4 text-red-600" />
                  <AlertDescription className="text-red-800">
                    Maximum resend attempts reached. Please contact support if you need help.
                  </AlertDescription>
                </Alert>
              ) : (
                <Button
                  variant="outline"
                  onClick={handleResendCode}
                  disabled={resendCooldown > 0 || isResending}
                  className="border-green-200 text-green-600 hover:bg-green-50"
                >
                  {isResending ? (
                    <>
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                      Sending...
                    </>
                  ) : resendCooldown > 0 ? (
                    <>
                      <Clock className="h-4 w-4 mr-2" />
                      Resend in {formatTime(resendCooldown)}
                    </>
                  ) : (
                    <>
                      <Mail className="h-4 w-4 mr-2" />
                      Resend Code {resendCount > 0 && `(${resendCount}/5)`}
                    </>
                  )}
                </Button>
              )}
            </div>

            {/* Help Section */}
            <div className="bg-gray-50 p-4 rounded-lg text-center">
              <h4 className="font-medium text-sm mb-2">Need Help?</h4>
              <div className="text-xs text-muted-foreground space-y-1">
                <p>• Check your spam/junk folder</p>
                <p>• Make sure {email} is correct</p>
                <p>• Use demo codes for testing: 123456, VERIFY, TEST123</p>
                <p>
                  • Contact support:{" "}
                  <a href="mailto:support@knittedgourmet.ng" className="text-green-600 hover:underline">
                    support@knittedgourmet.ng
                  </a>
                </p>
              </div>
            </div>
          </CardContent>

          <CardFooter className="text-center">
            <p className="text-sm text-muted-foreground">
              Wrong email address?{" "}
              <Link href="/auth/signup" className="text-green-600 hover:underline">
                Sign up again
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
