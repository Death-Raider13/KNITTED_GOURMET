"use client"

import { useState, useEffect } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, Clock, RefreshCw } from "lucide-react"

interface TestResult {
  name: string
  status: "pending" | "success" | "error"
  message: string
  data?: any
}

export default function TestIntegrationsPage() {
  const [tests, setTests] = useState<TestResult[]>([
    { name: "Database Connection", status: "pending", message: "Testing..." },
    { name: "Products Data", status: "pending", message: "Testing..." },
    { name: "Categories Data", status: "pending", message: "Testing..." },
    { name: "Vendors Data", status: "pending", message: "Testing..." },
    { name: "Homepage Stats", status: "pending", message: "Testing..." },
    { name: "Admin Dashboard", status: "pending", message: "Testing..." },
    { name: "Contact Form API", status: "pending", message: "Testing..." },
    { name: "Cart Functionality", status: "pending", message: "Testing..." },
  ])

  const [isRunning, setIsRunning] = useState(false)

  const updateTest = (name: string, status: "success" | "error", message: string, data?: any) => {
    setTests((prev) => prev.map((test) => (test.name === name ? { ...test, status, message, data } : test)))
  }

  const runTests = async () => {
    setIsRunning(true)

    // Reset all tests
    setTests((prev) => prev.map((test) => ({ ...test, status: "pending", message: "Testing..." })))

    try {
      // Test 1: Database Connection & Products
      console.log("[v0] Testing products data...")
      const productsResponse = await fetch("/api/test/products")
      if (productsResponse.ok) {
        const productsData = await productsResponse.json()
        updateTest("Products Data", "success", `Found ${productsData.count} products`, productsData)
      } else {
        updateTest("Products Data", "error", "Failed to fetch products")
      }

      // Test 2: Categories
      console.log("[v0] Testing categories data...")
      const categoriesResponse = await fetch("/api/test/categories")
      if (categoriesResponse.ok) {
        const categoriesData = await categoriesResponse.json()
        updateTest("Categories Data", "success", `Found ${categoriesData.count} categories`, categoriesData)
      } else {
        updateTest("Categories Data", "error", "Failed to fetch categories")
      }

      // Test 3: Vendors
      console.log("[v0] Testing vendors data...")
      const vendorsResponse = await fetch("/api/test/vendors")
      if (vendorsResponse.ok) {
        const vendorsData = await vendorsResponse.json()
        updateTest("Vendors Data", "success", `Found ${vendorsData.count} vendors`, vendorsData)
      } else {
        updateTest("Vendors Data", "error", "Failed to fetch vendors")
      }

      // Test 4: Homepage Stats
      console.log("[v0] Testing homepage stats...")
      const statsResponse = await fetch("/api/test/stats")
      if (statsResponse.ok) {
        const statsData = await statsResponse.json()
        updateTest("Homepage Stats", "success", "Stats loaded successfully", statsData)
      } else {
        updateTest("Homepage Stats", "error", "Failed to fetch homepage stats")
      }

      // Test 5: Admin Dashboard
      console.log("[v0] Testing admin dashboard...")
      const adminResponse = await fetch("/api/test/admin")
      if (adminResponse.ok) {
        const adminData = await adminResponse.json()
        updateTest("Admin Dashboard", "success", "Admin data loaded successfully", adminData)
      } else {
        updateTest("Admin Dashboard", "error", "Failed to fetch admin data")
      }

      // Test 6: Contact Form
      console.log("[v0] Testing contact form...")
      const contactResponse = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: "Test User",
          email: "test@example.com",
          subject: "Integration Test",
          category: "technical",
          message: "This is a test message from the integration testing system.",
        }),
      })
      if (contactResponse.ok) {
        updateTest("Contact Form API", "success", "Contact form submission successful")
      } else {
        updateTest("Contact Form API", "error", "Contact form submission failed")
      }

      // Test 7: Cart Functionality
      console.log("[v0] Testing cart functionality...")
      const cartResponse = await fetch("/api/test/cart")
      if (cartResponse.ok) {
        const cartData = await cartResponse.json()
        updateTest("Cart Functionality", "success", "Cart system operational", cartData)
      } else {
        updateTest("Cart Functionality", "error", "Cart system failed")
      }

      // Test 8: Database Connection (overall)
      const allTestsPassed = tests.every((test) => test.status === "success")
      updateTest(
        "Database Connection",
        allTestsPassed ? "success" : "error",
        allTestsPassed ? "All database operations successful" : "Some database operations failed",
      )
    } catch (error) {
      console.error("[v0] Test execution error:", error)
      updateTest("Database Connection", "error", "Test execution failed")
    }

    setIsRunning(false)
  }

  useEffect(() => {
    runTests()
  }, [])

  const getStatusIcon = (status: TestResult["status"]) => {
    switch (status) {
      case "success":
        return <CheckCircle className="h-5 w-5 text-green-600" />
      case "error":
        return <XCircle className="h-5 w-5 text-red-600" />
      default:
        return <Clock className="h-5 w-5 text-yellow-600" />
    }
  }

  const getStatusBadge = (status: TestResult["status"]) => {
    switch (status) {
      case "success":
        return <Badge className="bg-green-100 text-green-800">Passed</Badge>
      case "error":
        return <Badge className="bg-red-100 text-red-800">Failed</Badge>
      default:
        return <Badge className="bg-yellow-100 text-yellow-800">Running</Badge>
    }
  }

  const successCount = tests.filter((test) => test.status === "success").length
  const errorCount = tests.filter((test) => test.status === "error").length
  const pendingCount = tests.filter((test) => test.status === "pending").length

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-4 text-green-600">Integration Testing Dashboard</h1>
            <p className="text-lg text-muted-foreground">
              Testing all database integrations and functionality to ensure everything works with real data
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            <Card className="border-green-100">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-green-600">{successCount}</div>
                <div className="text-sm text-muted-foreground">Tests Passed</div>
              </CardContent>
            </Card>
            <Card className="border-red-100">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-red-600">{errorCount}</div>
                <div className="text-sm text-muted-foreground">Tests Failed</div>
              </CardContent>
            </Card>
            <Card className="border-yellow-100">
              <CardContent className="p-4 text-center">
                <div className="text-2xl font-bold text-yellow-600">{pendingCount}</div>
                <div className="text-sm text-muted-foreground">Tests Running</div>
              </CardContent>
            </Card>
          </div>

          <div className="flex justify-center mb-8">
            <Button onClick={runTests} disabled={isRunning} className="bg-green-600 hover:bg-green-700">
              {isRunning ? (
                <>
                  <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  Running Tests...
                </>
              ) : (
                <>
                  <RefreshCw className="h-4 w-4 mr-2" />
                  Run Tests Again
                </>
              )}
            </Button>
          </div>

          <div className="space-y-4">
            {tests.map((test) => (
              <Card key={test.name} className="border-green-100">
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center gap-3">
                      {getStatusIcon(test.status)}
                      {test.name}
                    </CardTitle>
                    {getStatusBadge(test.status)}
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <p className="text-muted-foreground mb-2">{test.message}</p>
                  {test.data && (
                    <details className="text-sm">
                      <summary className="cursor-pointer text-green-600 hover:text-green-700">View Test Data</summary>
                      <pre className="mt-2 p-3 bg-muted rounded text-xs overflow-auto">
                        {JSON.stringify(test.data, null, 2)}
                      </pre>
                    </details>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>

          {!isRunning && (
            <div className="mt-8 p-6 bg-muted/30 rounded-lg">
              <h3 className="text-lg font-semibold mb-3 text-green-600">Test Summary</h3>
              <p className="text-muted-foreground">
                {successCount === tests.length
                  ? "🎉 All integrations are working perfectly! Your KNITTED GOURMET e-commerce platform is fully functional with real data."
                  : errorCount > 0
                    ? `⚠️ ${errorCount} test(s) failed. Please check the failed tests above and ensure your database is properly set up.`
                    : "🔄 Tests are still running..."}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  )
}
