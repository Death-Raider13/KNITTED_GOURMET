"use client"

import type React from "react"

import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"
import { signInAction, getUserSessionAction } from "@/actions/auth"
import { getUserVerificationStatusAction } from "@/actions/email"

export default function SignInPage() {
  const [loading, setLoading] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    const checkSession = async () => {
      const session = await getUserSessionAction()
      if (session.success && session.user) {
        // If already logged in, redirect to dashboard based on user type
        if (session.user.type === "admin") {
          router.push("/admin/dashboard")
        } else if (session.user.type === "vendor") {
          router.push("/vendor/dashboard")
        } else {
          router.push("/account/dashboard")
        }
      }
    }
    checkSession()
  }, [router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    const formData = new FormData(event.currentTarget)
    const email = formData.get("email") as string

    const result = await signInAction(formData)

    if (result.success) {
      // Check email verification status
      const verificationStatus = await getUserVerificationStatusAction(email)
      if (verificationStatus.success && !verificationStatus.isVerified) {
        toast({
          title: "Account Not Verified",
          description: "Please verify your email address to log in.",
          variant: "destructive",
        })
        router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`)
      } else if (verificationStatus.success && verificationStatus.isVerified) {
        toast({
          title: "Sign In Successful!",
          description: result.message,
        })
        // Redirect based on user type
        if (result.user?.type === "admin") {
          router.push("/admin/dashboard")
        } else if (result.user?.type === "vendor") {
          router.push("/vendor/dashboard")
        } else {
          router.push("/account/dashboard")
        }
      } else {
        // This case should ideally not happen if signInAction was successful
        toast({
          title: "Sign In Failed",
          description: verificationStatus.error || "Could not determine verification status.",
          variant: "destructive",
        })
      }
    } else {
      toast({
        title: "Sign In Failed",
        description: result.message,
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  return (
    <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100 px-4 py-12 sm:px-6 lg:px-8">
      <Card className="w-full max-w-md">
        <CardHeader className="space-y-1 text-center">
          <CardTitle className="text-3xl font-bold">Sign In</CardTitle>
          <CardDescription>Enter your credentials to access your account.</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" name="email" placeholder="m@example.com" required type="email" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" name="password" required type="password" />
            </div>
            <Button className="w-full" type="submit" disabled={loading}>
              {loading ? "Signing In..." : "Sign In"}
            </Button>
          </form>
          <div className="mt-4 text-center text-sm">
            Don't have an account?{" "}
            <Link className="underline" href="/auth/signup">
              Sign Up
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
