import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Package, Clock, RefreshCw, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function ReturnsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-12 px-4">
        <div className="container mx-auto max-w-4xl">
          <div className="mb-8">
            <Button variant="ghost" className="mb-4" asChild>
              <Link href="/">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Home
              </Link>
            </Button>
            <h1 className="text-4xl font-bold mb-4 text-green-600">Returns & Exchanges</h1>
            <p className="text-lg text-muted-foreground">
              Easy returns and exchanges for your KNITTED_GOURMET Nigeria purchases
            </p>
          </div>

          <Card className="border-green-100">
            <CardContent className="p-8 space-y-8">
              <section>
                <h2 className="text-2xl font-bold mb-4 text-green-600">Return Policy</h2>
                <p className="text-muted-foreground mb-4">
                  We want you to be completely satisfied with your purchase from KNITTED_GOURMET Nigeria. If you're not
                  happy with your order, we offer a simple return process.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center p-4 border rounded-lg border-green-100">
                    <Clock className="h-8 w-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">7-Day Return Window</h3>
                    <p className="text-sm text-muted-foreground">
                      Return items within 7 days of delivery for a full refund
                    </p>
                  </div>
                  <div className="text-center p-4 border rounded-lg border-green-100">
                    <Package className="h-8 w-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Original Condition</h3>
                    <p className="text-sm text-muted-foreground">
                      Items must be unused and in original packaging
                    </p>
                  </div>
                  <div className="text-center p-4 border rounded-lg border-green-100">
                    <RefreshCw className="h-8 w-8 text-green-600 mx-auto mb-3" />
                    <h3 className="font-semibold mb-2">Free Returns</h3>
                    <p className="text-sm text-muted-foreground">
                      Free return shipping for defective or incorrect items
                    </p>
                  </div>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-2xl font-bold mb-4 text-green-600">How to Return an Item</h2>
                <div className="space-y-4">
                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-green-600">1</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Contact the Vendor</h3>
                      <p className="text-sm text-muted-foreground">
                        Reach out to the vendor directly through their store page or contact our customer service team.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-green-600">2</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Get Return Authorization</h3>
                      <p className="text-sm text-muted-foreground">
                        Receive a return authorization number and return shipping label if applicable.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-green-600">3</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Package and Ship</h3>
                      <p className="text-sm text-muted-foreground">
                        Securely package the item with all original materials and ship using the provided label.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-bold text-green-600">4</span>
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">Receive Refund</h3>
                      <p className="text-sm text-muted-foreground">
                        Once we receive and inspect your return, your refund will be processed within 5-7 business days.
                      </p>
                    </div>
                  </div>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-2xl font-bold mb-4 text-green-600">Return Conditions</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-green-600">Returnable Items</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        Defective or damaged products
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        Items significantly different from description
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        Wrong item sent
                      </li>
                      <li className="flex items-center">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        Unused items in original packaging
                      </li>
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-lg font-semibold mb-3 text-red-600">Non-Returnable Items</h3>
                    <ul className="space-y-2 text-sm text-muted-foreground">
                      <li className="flex items-center">
                        <span className="h-4 w-4 text-red-600 mr-2">×</span>
                        Perishable food items (confectioneries with short shelf life)
                      </li>
                      <li className="flex items-center">
                        <span className="h-4 w-4 text-red-600 mr-2">×</span>
                        Personalized or custom-made items
                      </li>
                      <li className="flex items-center">
                        <span className="h-4 w-4 text-red-600 mr-2">×</span>
                        Items damaged by misuse
                      </li>
                      <li className="flex items-center">
                        <span className="h-4 w-4 text-red-600 mr-2">×</span>
                        Items returned after 7 days
                      </li>
                    </ul>
                  </div>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-2xl font-bold mb-4 text-green-600">Refund Information</h2>
                <div className="space-y-4">
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h3 className="font-semibold text-green-800 mb-2">Refund Timeline</h3>
                    <p className="text-sm text-green-700">
                      Refunds are processed within 5-7 business days after we receive your returned item. You'll receive
                      an email confirmation once the refund is initiated.
                    </p>
                  </div>

                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h3 className="font-semibold text-blue-800 mb-2">Refund Method</h3>
                    <p className="text-sm text-blue-700">
                      Refunds are credited back to your original payment method. Bank transfers may take 3-5 additional
                      business days to reflect in your account.
                    </p>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h3 className="font-semibold text-yellow-800 mb-2">Shipping Costs</h3>
                    <p className="text-sm text-yellow-700">
                      Original shipping costs are non-refundable unless the item was defective or incorrectly sent.
                      Return shipping is free for defective items.
                    </p>
                  </div>
                </div>
              </section>

              <Separator />

              <section>
                <h2 className="text-2xl font-bold mb-4 text-green-600">Need Help?</h2>
                <p className="text-muted-foreground mb-4">
                  If you have any questions about returns or need assistance with your return, please contact us:
                </p>
                <div className="space-y-2 text-muted-foreground">
                  <p>
                    <strong>Email:</strong> returns@knittedgourmet.ng
                  </p>
                  <p>
                    <strong>Phone:</strong> +234 800 KNITTED
                  </p>
                  <p>
                    <strong>Hours:</strong> Monday - Friday, 9:00 AM - 6:00 PM (WAT)
                  </p>
                </div>
                <div className="mt-6">
                  <Button className="bg-green-600 hover:bg-green-700" asChild>
                    <Link href="/contact">Contact Customer Service</Link>
                  </Button>
                </div>
              </section>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}