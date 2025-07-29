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
  const [sessionChecked, setSessionChecked] = useState(false)
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    let isMounted = true

    const checkSession = async () => {
      try {
        const session = await getUserSessionAction()
        if (session.success && session.user && isMounted) {
          // If already logged in, redirect to dashboard based on user type
          const dashboardPath = session.user.type === "admin" 
            ? "/admin/dashboard"
            : session.user.type === "vendor"
            ? "/vendor/dashboard"
            : "/account/dashboard"
          
          router.replace(dashboardPath) // Use replace instead of push
          return
        }
      } catch (error) {
        console.error('Session check error:', error)
      } finally {
        if (isMounted) {
          setSessionChecked(true)
        }
      }
    }
    
    checkSession()

    return () => {
      isMounted = false
    }
  }, [router])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    
    try {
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
          
          // Small delay before redirect to ensure session is set
          setTimeout(() => {
            const dashboardPath = result.user?.type === "admin"
              ? "/admin/dashboard"
              : result.user?.type === "vendor"
              ? "/vendor/dashboard"
              : "/account/dashboard"
            
            router.replace(dashboardPath) // Use replace instead of push
          }, 500)
        } else {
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
    } catch (error) {
      console.error('Sign in error:', error)
      toast({
        title: "Error",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      })
    } finally {
      setLoading(false)
    }
  }

  // Show loading while checking session
  if (!sessionChecked) {
    return (
      <div className="flex min-h-[calc(100vh-64px)] items-center justify-center bg-gray-100">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    )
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
          
          {/* Test credentials helper */}
          <div className="mt-6 p-3 bg-gray-50 rounded-lg text-xs">
            <div className="font-semibold mb-2">Test Credentials:</div>
            <div className="space-y-1">
              <div><strong>Admin:</strong> lateefedidi4@gmail.com / lovers@1203</div>
              <div><strong>Vendor:</strong> vendor@example.com / password123</div>
              <div><strong>Customer:</strong> customer@example.com / password123</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
