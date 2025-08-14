"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Key, Shield, ArrowLeft, Eye, EyeOff } from "lucide-react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { useToast } from "@/hooks/use-toast"

export default function AdminLoginPage() {
  const [adminKey, setAdminKey] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [adminEmail, setAdminEmail] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  useEffect(() => {
    // Get the admin email from localStorage
    const email = localStorage.getItem("adminEmail")
    if (!email) {
      router.push("/auth/signin")
      return
    }
    setAdminEmail(email)
  }, [router])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate loading
    await new Promise((resolve) => setTimeout(resolve, 1000))

    const adminCredentials = {
      "lateefedidi4@gmail.com": "ADMIN_LATEEF",
      "edidifathia73@gmail.com": "ADMIN_FATHIA",
    }

    if (adminCredentials[adminEmail as keyof typeof adminCredentials] === adminKey) {
      // Create admin user object
      const adminUser = {
        id: `admin_${adminEmail.split("@")[0]}`,
        email: adminEmail,
        name: adminEmail === "lateefedidi4@gmail.com" ? "Lateef Edidi" : "Fathia Edidi",
        type: "admin",
        emailVerified: true,
      }

      localStorage.setItem("currentUser", JSON.stringify(adminUser))
      localStorage.removeItem("adminEmail") // Clean up

      toast({
        title: "Admin Access Granted",
        description: "Welcome to the admin dashboard!",
      })

      router.push("/admin/dashboard")
    } else {
      toast({
        title: "Access Denied",
        description: "Invalid admin key. Please try again.",
        variant: "destructive",
      })
    }

    setIsLoading(false)
  }

  const getAdminName = () => {
    if (adminEmail === "lateefedidi4@gmail.com") return "Lateef"
    if (adminEmail === "edidifathia73@gmail.com") return "Fathia"
    return "Admin"
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-12 px-4 bg-gradient-to-br from-red-50 to-orange-50">
        <Card className="w-full max-w-md shadow-lg border-red-200">
          <CardHeader className="text-center">
            <div className="mx-auto w-12 h-12 bg-gradient-to-r from-red-600 to-orange-600 rounded-full flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-white" />
            </div>
            <CardTitle className="text-2xl text-red-700">Admin Access Required</CardTitle>
            <CardDescription>
              Hello {getAdminName()}! Please enter your admin key to access the administrative dashboard.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="mb-4 p-3 bg-blue-50 rounded-md border border-blue-200">
              <p className="text-sm text-blue-800">
                <strong>Email:</strong> {adminEmail}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="adminKey">Admin Key</Label>
                <div className="relative">
                  <Key className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="adminKey"
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your admin key"
                    className="pl-10 pr-10"
                    value={adminKey}
                    onChange={(e) => setAdminKey(e.target.value)}
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </Button>
                </div>
              </div>

              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={isLoading}>
                {isLoading ? "Verifying..." : "Access Dashboard"}
              </Button>
            </form>

            <div className="mt-6 p-4 bg-yellow-50 rounded-md border border-yellow-200">
              <div className="flex items-start space-x-2">
                <Shield className="h-4 w-4 text-yellow-600 mt-0.5" />
                <div className="text-sm text-yellow-800">
                  <p className="font-medium">Security Notice</p>
                  <p className="mt-1">
                    This area is restricted to authorized administrators only. All access attempts are logged and
                    monitored for security purposes.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 text-center">
              <Button variant="ghost" className="text-red-600 hover:text-red-700" asChild>
                <Link href="/auth/signin">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Back to Login
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  )
}
