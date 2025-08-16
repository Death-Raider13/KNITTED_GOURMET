"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RotateCcw, Package, Clock, CheckCircle, XCircle, ArrowRight } from "lucide-react"

export default function ReturnsPage() {
  const [activeTab, setActiveTab] = useState("policy")

  const returnSteps = [
    {
      step: 1,
      title: "Check Eligibility",
      description: "Ensure your item qualifies for return within our 7-day policy",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      step: 2,
      title: "Request Return",
      description: "Fill out the return form or contact customer service",
      icon: Package,
      color: "text-blue-600",
    },
    {
      step: 3,
      title: "Package Item",
      description: "Pack the item in original packaging with all accessories",
      icon: Package,
      color: "text-orange-600",
    },
    {
      step: 4,
      title: "Ship or Schedule Pickup",
      description: "Send the item back or schedule a pickup from your location",
      icon: RotateCcw,
      color: "text-purple-600",
    },
    {
      step: 5,
      title: "Receive Refund",
      description: "Get your refund within 5-7 business days after inspection",
      icon: CheckCircle,
      color: "text-green-600",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-green-600">Returns & Exchanges</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We want you to be completely satisfied with your purchase. Learn about our return policy and process.
            </p>
          </div>

          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-3 bg-green-50">
              <TabsTrigger value="policy" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Return Policy
              </TabsTrigger>
              <TabsTrigger value="process" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Return Process
              </TabsTrigger>
              <TabsTrigger value="form" className="data-[state=active]:bg-green-600 data-[state=active]:text-white">
                Return Request
              </TabsTrigger>
            </TabsList>

            <TabsContent value="policy" className="mt-8">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Return Policy */}
                <Card className="border-green-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-green-600">
                      <CheckCircle className="h-5 w-5" />
                      What Can Be Returned
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Clothing & Accessories</p>
                        <p className="text-sm text-muted-foreground">Unworn items with original tags</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Bags & Purses</p>
                        <p className="text-sm text-muted-foreground">Unused items in original packaging</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Jewelry</p>
                        <p className="text-sm text-muted-foreground">Items in original condition and packaging</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-green-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Defective Items</p>
                        <p className="text-sm text-muted-foreground">Items with manufacturing defects</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                {/* What Cannot Be Returned */}
                <Card className="border-red-100">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-red-600">
                      <XCircle className="h-5 w-5" />
                      What Cannot Be Returned
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Confectioneries & Food Items</p>
                        <p className="text-sm text-muted-foreground">For hygiene and safety reasons</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Custom/Personalized Items</p>
                        <p className="text-sm text-muted-foreground">Made-to-order products</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Items After 7 Days</p>
                        <p className="text-sm text-muted-foreground">Returns must be initiated within 7 days</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <XCircle className="h-5 w-5 text-red-600 mt-0.5" />
                      <div>
                        <p className="font-medium">Damaged by Customer</p>
                        <p className="text-sm text-muted-foreground">Items damaged through misuse</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Key Policy Points */}
              <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
                <Card className="text-center border-green-100">
                  <CardContent className="p-6">
                    <Clock className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">7-Day Window</h3>
                    <p className="text-sm text-muted-foreground">Returns must be initiated within 7 days of delivery</p>
                  </CardContent>
                </Card>

                <Card className="text-center border-green-100">
                  <CardContent className="p-6">
                    <Package className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Original Condition</h3>
                    <p className="text-sm text-muted-foreground">Items must be unused and in original packaging</p>
                  </CardContent>
                </Card>

                <Card className="text-center border-green-100">
                  <CardContent className="p-6">
                    <RotateCcw className="h-12 w-12 text-green-600 mx-auto mb-4" />
                    <h3 className="font-semibold mb-2">Free Returns</h3>
                    <p className="text-sm text-muted-foreground">We cover return shipping for defective items</p>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="process" className="mt-8">
              <div className="max-w-4xl mx-auto">
                <h2 className="text-2xl font-bold text-center mb-8">How to Return Your Item</h2>

                <div className="space-y-8">
                  {returnSteps.map((step, index) => {
                    const IconComponent = step.icon
                    return (
                      <div key={step.step} className="flex items-start gap-6">
                        <div className="flex-shrink-0">
                          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                            <span className="text-green-600 font-bold">{step.step}</span>
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <IconComponent className={`h-6 w-6 ${step.color}`} />
                            <h3 className="text-lg font-semibold">{step.title}</h3>
                          </div>
                          <p className="text-muted-foreground">{step.description}</p>
                        </div>
                        {index < returnSteps.length - 1 && (
                          <ArrowRight className="h-6 w-6 text-muted-foreground mt-3" />
                        )}
                      </div>
                    )
                  })}
                </div>

                {/* Additional Information */}
                <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="border-blue-100">
                    <CardHeader>
                      <CardTitle className="text-blue-600">Refund Timeline</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Return received: 1-2 business days</li>
                        <li>• Item inspection: 1-2 business days</li>
                        <li>• Refund processing: 2-3 business days</li>
                        <li>• Bank processing: 1-2 business days</li>
                      </ul>
                      <p className="text-xs text-muted-foreground mt-3">
                        Total time: 5-7 business days from when we receive your return
                      </p>
                    </CardContent>
                  </Card>

                  <Card className="border-orange-100">
                    <CardHeader>
                      <CardTitle className="text-orange-600">Exchange Process</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ul className="space-y-2 text-sm">
                        <li>• Contact customer service first</li>
                        <li>• Confirm new item availability</li>
                        <li>• Pay difference if applicable</li>
                        <li>• Send original item back</li>
                        <li>• Receive new item within 5-7 days</li>
                      </ul>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="form" className="mt-8">
              <div className="max-w-2xl mx-auto">
                <Card className="border-green-100">
                  <CardHeader>
                    <CardTitle className="text-green-600">Return Request Form</CardTitle>
                    <p className="text-muted-foreground">
                      Fill out this form to initiate a return. We'll get back to you within 24 hours.
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="orderNumber">Order Number *</Label>
                        <Input id="orderNumber" placeholder="e.g., KG-2024-001234" />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input id="email" type="email" placeholder="your@email.com" />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="firstName">First Name *</Label>
                        <Input id="firstName" placeholder="Enter your first name" />
                      </div>
                      <div>
                        <Label htmlFor="lastName">Last Name *</Label>
                        <Input id="lastName" placeholder="Enter your last name" />
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="phone">Phone Number *</Label>
                      <Input id="phone" placeholder="+234 800 000 0000" />
                    </div>

                    <div>
                      <Label htmlFor="returnReason">Reason for Return *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a reason" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="defective">Item is defective</SelectItem>
                          <SelectItem value="wrong-item">Wrong item received</SelectItem>
                          <SelectItem value="not-as-described">Not as described</SelectItem>
                          <SelectItem value="size-issue">Size/fit issue</SelectItem>
                          <SelectItem value="changed-mind">Changed my mind</SelectItem>
                          <SelectItem value="damaged">Item arrived damaged</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="description">Detailed Description *</Label>
                      <Textarea
                        id="description"
                        placeholder="Please provide details about the issue or reason for return..."
                        rows={4}
                      />
                    </div>

                    <div>
                      <Label htmlFor="preferredResolution">Preferred Resolution *</Label>
                      <Select>
                        <SelectTrigger>
                          <SelectValue placeholder="What would you like us to do?" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="refund">Full refund</SelectItem>
                          <SelectItem value="exchange">Exchange for same item</SelectItem>
                          <SelectItem value="store-credit">Store credit</SelectItem>
                          <SelectItem value="replacement">Replacement item</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div className="flex items-center space-x-2">
                      <input type="checkbox" id="terms" className="rounded" />
                      <Label htmlFor="terms" className="text-sm">
                        I confirm that the item is in its original condition and packaging, and I understand the return
                        policy terms.
                      </Label>
                    </div>

                    <Button className="w-full bg-green-600 hover:bg-green-700" size="lg">
                      Submit Return Request
                    </Button>

                    <div className="text-center">
                      <p className="text-sm text-muted-foreground">
                        Need help? Contact our support team at{" "}
                        <a href="mailto:support@knittedgourmet.ng" className="text-green-600 hover:underline">
                          support@knittedgourmet.ng
                        </a>{" "}
                        or call{" "}
                        <a href="tel:+2348001234567" className="text-green-600 hover:underline">
                          +234 800 123 4567
                        </a>
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
