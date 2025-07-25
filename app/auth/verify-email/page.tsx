"use client"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { CheckCircle, AlertCircle, Mail, Loader2 } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useToast } from "@/hooks/use-toast"
import { EmailService } from "@/lib/email-service"

// Mock user database - In production, this would be in your database
// NOTE: In a real application, user data and verification status would be managed via a database.
// This mock array is for demonstration purposes and will not persist changes across server restarts.
const mockUsers = [
  {
    id: 1,
    email: "lateefedidi4@gmail.com",
    password: "lovers@1203",
    type: "admin",
    name: "Admin User",
    verified: true,
  },
  {
    id: 2,
    email: "vendor@example.com",
    password: "password123",
    type: "vendor",
    name: "Test Vendor",
    businessName: "Test Business",
    verified: true,
  },
  {
    id: 3,
    email: "customer@example.com",
    password: "password123",
    type: "customer",
    name: "Test Customer",
    verified: true,
  },
]

export default function VerifyEmailPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const email = searchParams.get("email")
  const initialCode = searchParams.get("code")
  const emailFailed = searchParams.get("email_failed") === "true"

  const [verificationCode, setVerificationCode] = useState(initialCode || "")
  const [status, setStatus] = useState<"idle" | "verifying" | "resending" | "success" | "error">("idle")
  const [message, setMessage] = useState("")
  const [pendingVerification, setPendingVerification] = useState<any>(null)
  const { toast } = useToast()

  useEffect(() => {
    if (!email) {
      router.push("/auth/signup") // Redirect if no email in query
      return
    }

    const storedPending = localStorage.getItem("pendingVerification")
    if (storedPending) {
      const parsed = JSON.parse(storedPending)
      if (parsed.email === email) {
        setPendingVerification(parsed)
        // If code is in URL and matches, auto-verify
        if (initialCode && parsed.verificationCode === initialCode) {
          handleVerify(initialCode, parsed)
        }
      } else {
        setMessage("No pending verification found for this email. Please sign up again.")
        setStatus("error")
      }
    } else {
      setMessage("No pending verification found. Please sign up again.")
      setStatus("error")
    }
  }, [email, initialCode, router])

  const handleVerify = async (code: string, pendingData: any = pendingVerification) => {
    if (!pendingData) {
      setMessage("No pending verification data found. Please sign up again.")
      setStatus("error")
      return
    }

    setStatus("verifying")
    setMessage("")

    try {
      // Simulate API call delay
      await new Promise((resolve) => setTimeout(resolve, 1000))

      if (code === pendingData.verificationCode) {
        // Check if code is expired (e.g., 15 minutes)
        const fifteenMinutes = 15 * 60 * 1000
        if (Date.now() - pendingData.timestamp > fifteenMinutes) {
          throw new Error("Verification code has expired. Please request a new one.")
        }

        // Update user status in mock database
        const userIndex = mockUsers.findIndex((u) => u.email === pendingData.email)
        if (userIndex !== -1) {
          mockUsers[userIndex].verified = true
          // Also update localStorage if user is signed in (e.g., vendor onboarding)
          const currentUser = localStorage.getItem("currentUser")
          if (currentUser) {
            const parsedUser = JSON.parse(currentUser)
            if (parsedUser.email === pendingData.email) {
              localStorage.setItem("currentUser", JSON.stringify({ ...parsedUser, verified: true }))
            }
          }
        } else {
          // This case should ideally not happen if signup added the user
          throw new Error("User not found in database.")
        }

        localStorage.removeItem("pendingVerification") // Clear pending data

        setStatus("success")
        setMessage("Email verified successfully! Redirecting to your dashboard...")
        toast({
          title: "Verification Successful! 🎉",
          description: "Your email has been verified. Welcome to KNITTED_GOURMET!",
        })

        // Redirect based on user type or default
        setTimeout(() => {
          const user = mockUsers.find((u) => u.email === pendingData.email)
          if (user) {
            switch (user.type) {
              case "admin":
                router.push("/admin/dashboard")
                break
              case "vendor":
                router.push("/vendor/dashboard")
                break
              default:
                router.push("/account/dashboard")
            }
          } else {
            router.push("/auth/signin") // Fallback to signin if user not found
          }
        }, 2000)
      } else {
        throw new Error("Invalid verification code. Please try again.")
      }
    } catch (error: any) {
      setStatus("error")
      setMessage(error.message || "An unexpected error occurred during verification.")
      toast({
        title: "Verification Failed",
        description: error.message || "Please check the code and try again.",
        variant: "destructive",
      })
    }
  }

  const handleResend = async () => {
    if (!pendingVerification) {
      setMessage("No pending verification to resend. Please sign up again.")
      setStatus("error")
      return
    }

    setStatus("resending")
    setMessage("")

    try {
      // Generate a new verification code
      const newVerificationCode = Math.random().toString(36).substr(2, 6).toUpperCase()
      const updatedPending = {
        ...pendingVerification,
        verificationCode: newVerificationCode,
        timestamp: Date.now(), // Reset timestamp for new code
      }
      localStorage.setItem("pendingVerification", JSON.stringify(updatedPending))
      setPendingVerification(updatedPending) // Update state

      const emailService = EmailService.getInstance()
      const emailResult = await emailService.sendEmail(
        emailService.generateVerificationEmail(
          pendingVerification.email,
          newVerificationCode,
          pendingVerification.userName,
        ),
      )

      if (emailResult.success) {
        setStatus("idle")
        setMessage(`New verification email sent via ${emailResult.provider}. Check your inbox!`)
        toast({
          title: "Verification Email Resent!",
          description: `A new code has been sent to ${pendingVerification.email}.`,
        })
      } else {
        setStatus("error")
        setMessage(
          `Failed to resend email after ${emailResult.attempts} attempts. Error: ${emailResult.error}. Please try again later or contact support.`,
        )
        toast({
          title: "Resend Failed",
          description: `Could not resend verification email. Error: ${emailResult.error}`,
          variant: "destructive",
        })
      }
    } catch (error: any) {
      setStatus("error")
      setMessage(error.message || "An unexpected error occurred during resend.")
      toast({
        title: "Resend Failed",
        description: error.message || "An unexpected error occurred.",
        variant: "destructive",
      })
    }
  }

  if (!email) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center py-12 px-4">
          <Card className="w-full max-w-md text-center">
            <CardHeader>
              <CardTitle>Email Missing</CardTitle>
              <CardDescription>Please provide an email address to verify.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => router.push("/auth/signup")}>Go to Sign Up</Button>
            </CardContent>
            <Footer />
          </Card>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Verify Your Email</CardTitle>
            <CardDescription>
              A verification code has been sent to <strong>{email}</strong>. Please enter it below to activate your
              account.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            {emailFailed && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Email Delivery Failed</AlertTitle>
                <AlertDescription>
                  We had trouble sending the verification email. Please check your spam folder or try resending. You can
                  still verify manually with the code provided during signup.
                </AlertDescription>
              </Alert>
            )}

            {status === "success" && (
              <Alert className="border-green-200 bg-green-50">
                <CheckCircle className="h-4 w-4 text-green-600" />
                <AlertTitle className="text-green-800">Verification Successful!</AlertTitle>
                <AlertDescription className="text-green-800">{message}</AlertDescription>
              </Alert>
            )}

            {status === "error" && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Verification Failed</AlertTitle>
                <AlertDescription>{message}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="code">Verification Code</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="code"
                  type="text"
                  placeholder="Enter 6-digit code"
                  className="pl-10 text-center text-lg font-bold tracking-widest"
                  maxLength={6}
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value.toUpperCase())}
                  disabled={status === "verifying" || status === "success"}
                />
              </div>
            </div>

            <Button
              onClick={() => handleVerify(verificationCode)}
              className="w-full bg-green-600 hover:bg-green-700"
              disabled={verificationCode.length !== 6 || status === "verifying" || status === "success"}
            >
              {status === "verifying" ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Verifying...
                </>
              ) : (
                "Verify Account"
              )}
            </Button>

            <div className="text-center text-sm text-muted-foreground">
              Didn't receive the email?{" "}
              <Button
                variant="link"
                className="text-green-600 hover:underline p-0"
                onClick={handleResend}
                disabled={status === "resending" || status === "verifying" || status === "success"}
              >
                {status === "resending" ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Resending...
                  </>
                ) : (
                  "Resend Code"
                )}
              </Button>
            </div>
          </CardContent>
          <CardFooter className="text-center">
            <p className="text-sm text-muted-foreground">
              <Link href="/auth/signin" className="text-green-600 hover:underline">
                Back to Sign In
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
