"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { RotateCcw, Package, Clock, CheckCircle, AlertTriangle, Truck, CreditCard, MessageSquare } from "lucide-react"
import Link from "next/link"

export default function ReturnsPage() {
  const returnReasons = [
    "Item not as described",
    "Wrong item received",
    "Damaged during shipping",
    "Quality issues",
    "Changed my mind",
    "Size/fit issues",
    "Defective product",
    "Other",
  ]

  const returnProcess = [
    {
      step: 1,
      title: "Initiate Return",
      description: "Contact us within 7 days of delivery",
      icon: MessageSquare,
      color: "text-blue-600",
    },
    {
      step: 2,
      title: "Get Approval",
      description: "We'll review and approve your return request",
      icon: CheckCircle,
      color: "text-green-600",
    },
    {
      step: 3,
      title: "Package Item",
      description: "Pack the item securely in original packaging",
      icon: Package,
      color: "text-orange-600",
    },
    {
      step: 4,
      title: "Ship Back",
      description: "Send the item back using our prepaid label",
      icon: Truck,
      color: "text-purple-600",
    },
    {
      step: 5,
      title: "Get Refund",
      description: "Receive your refund within 3-5 business days",
      icon: CreditCard,
      color: "text-green-600",
    },
  ]

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-orange-600 to-red-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="mb-6">
              <RotateCcw className="h-16 w-16 mx-auto mb-4" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Returns & Exchanges</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              We want you to be completely satisfied with your purchase. Learn about our hassle-free return policy.
            </p>
            <Button size="lg" className="bg-white text-orange-600 hover:bg-gray-100">
              Start a Return
            </Button>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Quick Overview */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="pt-6">
                <Clock className="h-12 w-12 mx-auto mb-4 text-blue-600" />
                <h3 className="font-semibold mb-2">7-Day Return Window</h3>
                <p className="text-sm text-muted-foreground">
                  Return items within 7 days of delivery for a full refund
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <Package className="h-12 w-12 mx-auto mb-4 text-green-600" />
                <h3 className="font-semibold mb-2">Free Return Shipping</h3>
                <p className="text-sm text-muted-foreground">We provide prepaid return labels for eligible returns</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <CreditCard className="h-12 w-12 mx-auto mb-4 text-purple-600" />
                <h3 className="font-semibold mb-2">Quick Refunds</h3>
                <p className="text-sm text-muted-foreground">Refunds processed within 3-5 business days</p>
              </CardContent>
            </Card>
          </div>

          <Tabs defaultValue="policy" className="space-y-8">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="policy">Return Policy</TabsTrigger>
              <TabsTrigger value="process">Return Process</TabsTrigger>
              <TabsTrigger value="exchanges">Exchanges</TabsTrigger>
              <TabsTrigger value="contact">Contact Us</TabsTrigger>
            </TabsList>

            {/* Return Policy Tab */}
            <TabsContent value="policy" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <CheckCircle className="h-5 w-5 text-green-600" />
                    What Can Be Returned
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-medium text-green-600">✅ Returnable Items</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Handcrafted bags and purses</li>
                        <li>• Jewelry and accessories</li>
                        <li>• Clothing items (unworn, with tags)</li>
                        <li>• Non-perishable craft items</li>
                        <li>• Damaged or defective products</li>
                      </ul>
                    </div>
                    <div className="space-y-3">
                      <h4 className="font-medium text-red-600">❌ Non-Returnable Items</h4>
                      <ul className="space-y-2 text-sm">
                        <li>• Perishable confectioneries</li>
                        <li>• Custom-made items</li>
                        <li>• Items consumed or used</li>
                        <li>• Items without original packaging</li>
                        <li>• Items returned after 7 days</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <AlertTriangle className="h-5 w-5 text-orange-600" />
                    Return Conditions
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="p-4 bg-yellow-50 rounded-lg border border-yellow-200">
                      <h4 className="font-medium mb-2">Important Requirements:</h4>
                      <ul className="space-y-1 text-sm">
                        <li>• Items must be in original condition and packaging</li>
                        <li>• All tags and labels must be attached</li>
                        <li>• Return must be initiated within 7 days of delivery</li>
                        <li>• Original receipt or order number required</li>
                        <li>• Items must be clean and undamaged</li>
                      </ul>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium mb-2">Refund Timeline</h4>
                        <p className="text-sm text-muted-foreground">
                          Once we receive your returned item, we'll inspect it and process your refund within 3-5
                          business days. The refund will be credited to your original payment method.
                        </p>
                      </div>
                      <div>
                        <h4 className="font-medium mb-2">Return Shipping</h4>
                        <p className="text-sm text-muted-foreground">
                          We provide free return shipping labels for defective or incorrect items. For other returns,
                          return shipping costs may apply.
                        </p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Return Process Tab */}
            <TabsContent value="process" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Step-by-Step Return Process</CardTitle>
                  <CardDescription>Follow these simple steps to return your item</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {returnProcess.map((step, index) => (
                      <div key={step.step} className="flex items-start gap-4">
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
                            <step.icon className={`h-5 w-5 ${step.color}`} />
                          </div>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <Badge variant="outline">Step {step.step}</Badge>
                            <h3 className="font-semibold">{step.title}</h3>
                          </div>
                          <p className="text-muted-foreground">{step.description}</p>
                        </div>
                        {index < returnProcess.length - 1 && (
                          <div className="absolute left-5 mt-10 w-px h-6 bg-gray-200" />
                        )}
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Return Reasons</CardTitle>
                  <CardDescription>Select the reason that best describes your return</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                    {returnReasons.map((reason, index) => (
                      <Badge key={index} variant="outline" className="justify-center p-2">
                        {reason}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Exchanges Tab */}
            <TabsContent value="exchanges" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <RotateCcw className="h-5 w-5 text-blue-600" />
                    Exchange Policy
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-lg border border-blue-200">
                    <h4 className="font-medium mb-2">Exchange Options:</h4>
                    <ul className="space-y-1 text-sm">
                      <li>• Size exchanges for clothing and accessories</li>
                      <li>• Color exchanges (subject to availability)</li>
                      <li>• Style exchanges within the same price range</li>
                      <li>• Defective item replacements</li>
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium mb-2">Exchange Process</h4>
                      <ol className="space-y-1 text-sm list-decimal list-inside">
                        <li>Contact us to request an exchange</li>
                        <li>We'll check availability of desired item</li>
                        <li>Send back original item with prepaid label</li>
                        <li>New item ships once we receive the return</li>
                      </ol>
                    </div>
                    <div>
                      <h4 className="font-medium mb-2">Exchange Timeline</h4>
                      <p className="text-sm text-muted-foreground">
                        Exchanges typically take 5-7 business days to process. If the desired item is out of stock,
                        we'll offer a full refund or store credit.
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            {/* Contact Tab */}
            <TabsContent value="contact" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Need Help with Returns?</CardTitle>
                  <CardDescription>Our customer service team is here to assist you</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <h4 className="font-medium">Contact Information</h4>
                      <div className="space-y-3">
                        <div className="flex items-center gap-3">
                          <MessageSquare className="h-5 w-5 text-blue-600" />
                          <div>
                            <p className="font-medium">Live Chat</p>
                            <p className="text-sm text-muted-foreground">Available 9 AM - 6 PM WAT</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Package className="h-5 w-5 text-green-600" />
                          <div>
                            <p className="font-medium">returns@knittedgourmet.ng</p>
                            <p className="text-sm text-muted-foreground">Email us your return request</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <AlertTriangle className="h-5 w-5 text-orange-600" />
                          <div>
                            <p className="font-medium">+234 812 345 6789</p>
                            <p className="text-sm text-muted-foreground">Call for urgent returns</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <h4 className="font-medium">Quick Actions</h4>
                      <div className="space-y-2">
                        <Button className="w-full justify-start" asChild>
                          <Link href="/orders/track">
                            <Package className="h-4 w-4 mr-2" />
                            Track Your Order
                          </Link>
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                          <Link href="/contact">
                            <MessageSquare className="h-4 w-4 mr-2" />
                            Contact Support
                          </Link>
                        </Button>
                        <Button variant="outline" className="w-full justify-start bg-transparent" asChild>
                          <Link href="/faq">
                            <AlertTriangle className="h-4 w-4 mr-2" />
                            View FAQ
                          </Link>
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
      <Footer />
    </div>
  )
}
