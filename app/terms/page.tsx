import { Button } from "@/components/ui/button"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export default function TermsOfServiceLandingPage() {
  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Terms of Service</h1>
        <p className="mt-4 text-lg text-gray-600">
          Understand the rules and guidelines for using the KNITTED_GOURMET platform.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <Card>
          <CardHeader>
            <CardTitle>General Terms of Use</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              These terms apply to all users of the KNITTED_GOURMET website, covering general browsing, account
              creation, and purchasing.
            </p>
            <Button asChild>
              <Link href="/terms/user">Read User Terms</Link>
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Vendor Terms & Conditions</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-700 mb-4">
              Specific terms and conditions for vendors who wish to sell their products on the KNITTED_GOURMET
              marketplace.
            </p>
            <Button asChild>
              <Link href="/terms/vendor">Read Vendor Terms</Link>
            </Button>
          </CardContent>
        </Card>
      </div>

      <div className="prose max-w-3xl mx-auto mt-12 text-center">
        <p className="text-gray-600">
          By accessing or using our website, you agree to be bound by these Terms of Service and our Privacy Policy.
        </p>
        <p className="text-gray-600">Last updated: July 26, 2025</p>
      </div>
    </div>
  )
}
