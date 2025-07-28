"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"
import { useToast } from "@/hooks/use-toast"
import { verifyUserAccountAction, sendVerificationEmailAction } from "@/actions/email"
import { getUserSessionAction } from "@/actions/auth"
import Link from "next/link"
import { Loader2 } from "lucide-react"

export default function VerifyEmailPage() {
  const [code, setCode] = useState("")
  const [loading, setLoading] = useState(false)
  const [resending, setResending] = useState(false)
  const [emailFromUrl, setEmailFromUrl] = useState<string | null>(null)
  const [isVerified, setIsVerified] = useState(false)
  const router = useRouter()
  const searchParams = useSearchParams()
  const { toast } = useToast()

  useEffect(() => {
    const email = searchParams.get("email")
    const verificationCode = searchParams.get("code") // For direct link verification
    setEmailFromUrl(email)

    const checkVerificationStatus = async () => {
      if (email) {
        const session = await getUserSessionAction()
        if (session.success && session.user && session.user.email === email && session.user.verified) {
          setIsVerified(true)
          toast({
            title: "Email Already Verified",
            description: "Your email address is already verified. Redirecting to dashboard...",
          })
          setTimeout(() => router.push("/account/dashboard"), 2000)
          return
        }

        if (verificationCode) {
          setLoading(true)
          const result = await verifyUserAccountAction(email, verificationCode)
          if (result.success) {
            setIsVerified(true)
            toast({
              title: "Verification Successful!",
              description: result.message,
            })
            // Simulate session update on client if needed, or rely on server-side session
            if (result.sessionData) {
              // In a real app, you'd set a cookie or JWT here
              console.log("Session data received:", result.sessionData)
            }
            setTimeout(() => router.push("/account/dashboard"), 2000)
          } else {
            toast({
              title: "Verification Failed",
              description: result.error,
              variant: "destructive",
            })
          }
          setLoading(false)
        }
      } else {
        toast({
          title: "Missing Email",
          description: "No email provided for verification. Please sign up or sign in again.",
          variant: "destructive",
        })
        router.push("/auth/signup")
      }
    }
    checkVerificationStatus()
  }, [searchParams, router, toast])

  const handleVerify = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!emailFromUrl) {
      toast({
        title: "Error",
        description: "Email address not found. Please refresh the page or sign up again.",
        variant: "destructive",
      })
      return
    }
    setLoading(true)
    const result = await verifyUserAccountAction(emailFromUrl, code)

    if (result.success) {
      setIsVerified(true)
      toast({
        title: "Verification Successful!",
        description: result.message,
      })
      if (result.sessionData) {
        console.log("Session data received:", result.sessionData)
      }
      setTimeout(() => router.push("/account/dashboard"), 2000)
    } else {
      toast({
        title: "Verification Failed",
        description: result.error,
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  const handleResendCode = async () => {
    if (!emailFromUrl) {
      toast({
        title: "Error",
        description: "Email address not found. Cannot resend code.",
        variant: "destructive",
      })
      return
    }
    setResending(true)
    // In a real app, you'd fetch user details (name, accountType, userId) from your DB
    // For this mock, we'll use dummy data or assume it's available from a previous step
    const dummyUserName = "New User" // Replace with actual user name if available
    const dummyAccountType = "customer" // Replace with actual account type if available
    const dummyUserId = 999 // Replace with actual user ID if available

    const result = await sendVerificationEmailAction(emailFromUrl, dummyUserName, dummyAccountType, dummyUserId)

    if (result.success) {
      toast({
        title: "Code Resent!",
        description: `A new verification code has been sent to ${emailFromUrl}.`,
      })
    } else {
      toast({
        title: "Resend Failed",
        description: result.error || "Could not resend verification code. Please try again.",
        variant: "destructive",
      })
    }
    setResending(false)
  }

  if (!emailFromUrl) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold">Email Missing</CardTitle>
            <CardDescription>No email address provided for verification.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">
              Please ensure you navigate to this page from the signup process or use a valid verification link.
            </p>
            <Button asChild>
              <Link href="/auth/signup">Go to Sign Up</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (isVerified) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
        <Card className="w-full max-w-md text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-green-600">Email Verified!</CardTitle>
            <CardDescription>Your account has been successfully verified.</CardDescription>
          </CardHeader>
          <CardContent>
            <p className="mb-4">You will be redirected to your dashboard shortly.</p>
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-green-500" />
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold">Verify Your Email</CardTitle>
          <CardDescription>
            Enter the 6-digit code sent to <span className="font-medium text-gray-900">{emailFromUrl}</span>.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleVerify} className="space-y-6">
            <div className="space-y-2 text-center">
              <Label htmlFor="code" className="sr-only">
                Verification Code
              </Label>
              <InputOTP maxLength={6} value={code} onChange={(value: React.SetStateAction<string>) => setCode(value)}>
                <InputOTPGroup className="justify-center">
                  <InputOTPSlot index={0} />
                  <InputOTPSlot index={1} />
                  <InputOTPSlot index={2} />
                  <InputOTPSlot index={3} />
                  <InputOTPSlot index={4} />
                  <InputOTPSlot index={5} />
                </InputOTPGroup>
              </InputOTP>
            </div>
            <Button className="w-full" type="submit" disabled={loading || code.length !== 6}>
              {loading ? "Verifying..." : "Verify Account"}
            </Button>
          </form>
          <div className="mt-6 text-center text-sm">
            Didn't receive the code?{" "}
            <Button variant="link" onClick={handleResendCode} disabled={resending}>
              {resending ? "Resending..." : "Resend Code"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
