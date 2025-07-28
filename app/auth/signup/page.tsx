"use client"

import { CardFooter } from "@/components/ui/card"

import { Separator } from "@/components/ui/separator"

import type React from "react"
import { useState, useEffect } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useToast } from "@/hooks/use-toast"
import { signUpAction, getUserSessionAction } from "@/actions/auth"
import { sendVerificationEmailAction } from "@/actions/email"
import { Mail, Lock, Phone } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"

// Mock user database - In production, this would be in your database
// NOTE: For a real application, this data should be stored in a secure database,
// and verification codes/pending user data should also be stored server-side, not localStorage.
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

export default function SignUpPage() {
  const [accountType, setAccountType] = useState<"customer" | "vendor">("customer")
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

    const result = await signUpAction(formData)

    if (result.success) {
      toast({
        title: "Sign Up Successful!",
        description: result.message,
      })

      // Immediately send verification email after successful signup
      if (result.userId) {
        const email = formData.get("email") as string
        const name = formData.get("name") as string
        const accountType = formData.get("accountType") as "customer" | "vendor"

        const emailResult = await sendVerificationEmailAction(email, name, accountType, result.userId)

        if (emailResult.success) {
          toast({
            title: "Verification Email Sent!",
            description: `Please check your email at ${email} for the verification code.`,
          })
          router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`)
        } else {
          toast({
            title: "Failed to Send Verification Email",
            description:
              emailResult.error || "An error occurred while sending the verification email. Please try again later.",
            variant: "destructive",
          })
          // Even if email fails, user account is created, so still redirect to verify page
          router.push(`/auth/verify-email?email=${encodeURIComponent(email)}`)
        }
      }
    } else {
      toast({
        title: "Sign Up Failed",
        description: result.message,
        variant: "destructive",
      })
    }
    setLoading(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl">Create Account</CardTitle>
            <CardDescription>Join KNITTED_GOURMET Nigeria and start your journey</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" name="name" placeholder="John Doe" required type="text" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    placeholder="Enter your email"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number</Label>
                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input id="phone" name="phone" type="tel" placeholder="e.g., +234 803 123 4567" className="pl-10" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    name="password"
                    type="password"
                    placeholder="Create a password (min. 6 characters)"
                    className="pl-10 pr-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="accountType">Account Type</Label>
                <Select
                  value={accountType}
                  onValueChange={(value: "customer" | "vendor") => setAccountType(value)}
                  name="accountType"
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select account type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="customer">Customer</SelectItem>
                    <SelectItem value="vendor">Vendor</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {accountType === "vendor" && (
                <div className="space-y-2">
                  <Label htmlFor="businessName">Business Name</Label>
                  <Input
                    id="businessName"
                    name="businessName"
                    placeholder="Enter your business name"
                    required={accountType === "vendor"}
                    type="text"
                  />
                </div>
              )}

              <Button className="w-full" type="submit" disabled={loading}>
                {loading ? "Signing Up..." : "Sign Up"}
              </Button>
            </form>
            <div className="mt-6">
              <Separator className="my-4" />
              <div className="text-center text-sm text-muted-foreground">Or continue with</div>
              <div className="grid grid-cols-2 gap-4 mt-4">
                <Button
                  variant="outline"
                  className="border-green-200 hover:bg-green-50 bg-transparent"
                  onClick={() =>
                    toast({
                      title: "Social Signup",
                      description: "Google signup will be implemented with OAuth integration.",
                    })
                  }
                  disabled={loading}
                >
                  <svg className="w-4 h-4 mr-2" viewBox="0 0 24 24">
                    <path
                      fill="currentColor"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="currentColor"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    />
                    <path
                      fill="currentColor"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    />
                  </svg>
                  Google
                </Button>
                <Button
                  variant="outline"
                  className="border-green-200 hover:bg-green-50 bg-transparent"
                  onClick={() =>
                    toast({
                      title: "Social Signup",
                      description: "Facebook signup will be implemented with OAuth integration.",
                    })
                  }
                  disabled={loading}
                >
                  <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                  Facebook
                </Button>
              </div>
            </div>
          </CardContent>
          <CardFooter className="text-center">
            <p className="text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/auth/signin" className="text-green-600 hover:underline">
                Sign in
              </Link>
            </p>
          </CardFooter>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
