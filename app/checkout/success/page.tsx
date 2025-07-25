"use client"

import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, Package, Truck, Mail, ArrowRight } from "lucide-react"

export default function CheckoutSuccessPage() {
  const searchParams = useSearchParams()
  const orderNumber = searchParams.get("order") || "ORD-NG-123456"

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-2xl text-center">
          <div className="mb-8">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="h-12 w-12 text-green-600" />
            </div>
            <h1 className="text-3xl font-bold mb-4 text-green-600">Order Confirmed!</h1>
            <p className="text-lg text-muted-foreground">
              Thank you for your order. We're preparing your Nigerian treasures for shipment.
            </p>
          </div>

          <Card className="border-green-100 mb-8">
            <CardHeader>
              <CardTitle className="text-green-600">Order Details</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-center">
                <p className="text-sm text-muted-foreground">Order Number</p>
                <p className="text-2xl font-bold text-green-600">{orderNumber}</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
                <div className="flex flex-col items-center space-y-2">
                  <Mail className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="font-semibold">Confirmation Sent</p>
                    <p className="text-xs text-muted-foreground">Check your email</p>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <Package className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="font-semibold">Processing</p>
                    <p className="text-xs text-muted-foreground">1-2 business days</p>
                  </div>
                </div>

                <div className="flex flex-col items-center space-y-2">
                  <Truck className="h-8 w-8 text-green-600" />
                  <div>
                    <p className="font-semibold">Delivery</p>
                    <p className="text-xs text-muted-foreground">3-5 business days</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="space-y-4">
            <Button className="w-full bg-green-600 hover:bg-green-700" asChild>
              <Link href={`/orders/track?order=${orderNumber}`}>
                Track Your Order
                <ArrowRight className="h-4 w-4 ml-2" />
              </Link>
            </Button>

            <Button
              variant="outline"
              className="w-full border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
              asChild
            >
              <Link href="/">Continue Shopping</Link>
            </Button>
          </div>

          <div className="mt-8 p-4 bg-green-50 rounded-lg border border-green-200">
            <p className="text-sm text-green-800">
              <strong>What's Next?</strong> You'll receive an email confirmation shortly with your order details. Once
              your items are shipped, we'll send you tracking information so you can follow your package's journey.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
