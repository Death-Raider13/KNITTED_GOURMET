"use client"

import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { useEffect, useActionState } from "react" // Import useActionState
import { subscribeToNewsletter } from "@/actions/newsletter"

export function Footer() {
  const { toast } = useToast()
  const [newsletterState, newsletterAction] = useActionState(subscribeToNewsletter, null)

  useEffect(() => {
    if (newsletterState) {
      if (newsletterState.success) {
        toast({
          title: "Subscription Successful!",
          description: newsletterState.message,
        })
      } else {
        toast({
          title: "Subscription Failed",
          description: newsletterState.message,
          variant: "destructive",
        })
      }
    }
  }, [newsletterState, toast])

  return (
    <footer className="bg-gray-100 py-12 md:py-16">
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 md:grid-cols-4 md:gap-12">
        <div className="space-y-4">
          <Link className="flex items-center gap-2" href="/">
            <img src="/knitted-gourmet-logo.png" alt="KNITTED_GOURMET Logo" className="h-10 w-auto" />
            <span className="sr-only">KNITTED_GOURMET</span>
          </Link>
          <p className="text-sm text-gray-500">
            Your destination for authentic Nigerian confectioneries, exquisite crocheted bags, stylish clothing, and
            unique accessories.
          </p>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Quick Links</h3>
          <nav className="flex flex-col space-y-2">
            <Link className="text-sm hover:underline" href="/shop">
              Shop Now
            </Link>
            <Link className="text-sm hover:underline" href="/about">
              About Us
            </Link>
            <Link className="text-sm hover:underline" href="/contact">
              Contact
            </Link>
            <Link className="text-sm hover:underline" href="/faq">
              FAQ
            </Link>
            <Link className="text-sm hover:underline" href="/returns">
              Returns & Exchange
            </Link>
            <Link className="text-sm hover:underline" href="/shipping">
              Shipping Information
            </Link>
            <Link className="text-sm hover:underline" href="/orders">
              My Orders
            </Link>
          </nav>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Legal <Terms></Terms></h3>
          <nav className="flex flex-col space-y-2">
            <Link className="text-sm hover:underline" href="/privacy">
              Privacy Policy
            </Link>
            <Link className="text-sm hover:underline" href="/terms">
              Terms of Service
            </Link>
            <Link className="text-sm hover:underline" href="/terms/user">
              User Terms
            </Link>
            <Link className="text-sm hover:underline" href="/terms/vendor">
              Vendor Terms
            </Link>
          </nav>
        </div>
        <div className="space-y-4">
          <h3 className="text-lg font-semibold">Newsletter</h3>
          <p className="text-sm text-gray-500">Subscribe to our newsletter for updates and special offers.</p>
          <form action={newsletterAction} className="flex gap-2">
            <Input className="max-w-lg flex-1" placeholder="Enter your email" type="email" name="email" required />
            <Button type="submit" disabled={newsletterState?.pending}>
              {newsletterState?.pending ? "Subscribing..." : "Subscribe"}
            </Button>
          </form>
        </div>
      </div>
      <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
        © 2025 KNITTED_GOURMET. All rights reserved.
      </div>
    </footer>
  )
}
