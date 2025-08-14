"use client"

import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Search, MessageCircle, Phone, Mail, HelpCircle } from "lucide-react"
import { useState } from "react"
import Link from "next/link"

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const faqCategories = [
    {
      id: "orders",
      name: "Orders & Shipping",
      icon: "📦",
      faqs: [
        {
          question: "How long does shipping take within Nigeria?",
          answer:
            "We offer different shipping options: Lagos delivery takes 1-2 business days, other major cities take 2-4 business days, and remote areas may take 5-7 business days. Express delivery is available for urgent orders.",
        },
        {
          question: "Can I track my order?",
          answer:
            "Yes! Once your order is shipped, you'll receive a tracking number via email and SMS. You can track your order on our tracking page or through our delivery partners' websites.",
        },
        {
          question: "What if my order arrives damaged?",
          answer:
            "We're sorry if your order arrives damaged. Please contact us within 24 hours with photos of the damaged items. We'll arrange for a replacement or full refund immediately.",
        },
        {
          question: "Do you deliver nationwide in Nigeria?",
          answer:
            "Yes, we deliver to all 36 states in Nigeria including FCT. Delivery times and costs may vary based on location. Remote areas may require additional delivery time.",
        },
      ],
    },
    {
      id: "products",
      name: "Products & Quality",
      icon: "🛍️",
      faqs: [
        {
          question: "Are all products authentic Nigerian-made?",
          answer:
            "Yes! We work exclusively with verified Nigerian vendors and artisans. All our confectioneries are made with local ingredients, and our crafts are handmade by skilled Nigerian artisans.",
        },
        {
          question: "How do you ensure product quality?",
          answer:
            "We have a strict vendor verification process and quality control system. All vendors must meet our standards, and we regularly inspect products. Customer reviews also help us maintain quality.",
        },
        {
          question: "What's the shelf life of confectioneries?",
          answer:
            "Most of our confectioneries have a shelf life of 2-4 weeks when stored properly. Each product listing includes specific storage instructions and expiry information.",
        },
        {
          question: "Can I request custom products?",
          answer:
            "Many of our vendors offer customization services. Look for the 'Custom Orders' badge on vendor profiles, or contact vendors directly through their shop pages to discuss custom requirements.",
        },
      ],
    },
    {
      id: "payments",
      name: "Payments & Pricing",
      icon: "💳",
      faqs: [
        {
          question: "What payment methods do you accept?",
          answer:
            "We accept bank transfers, debit cards, Paystack, Flutterwave, and mobile money payments. All transactions are secure and encrypted for your safety.",
        },
        {
          question: "Are prices negotiable?",
          answer:
            "Prices are set by individual vendors. Some vendors may offer bulk discounts or seasonal promotions. You can contact vendors directly to inquire about special pricing for large orders.",
        },
        {
          question: "Do you offer installment payments?",
          answer:
            "Currently, we don't offer installment payments. However, we're working on introducing flexible payment options in the future. Stay tuned for updates!",
        },
        {
          question: "Are there any hidden fees?",
          answer:
            "No hidden fees! The price you see includes the product cost. Shipping fees are clearly displayed at checkout before you complete your purchase.",
        },
      ],
    },
    {
      id: "account",
      name: "Account & Security",
      icon: "👤",
      faqs: [
        {
          question: "How do I create an account?",
          answer:
            "Click 'Sign Up' in the top menu, fill in your details, and verify your email address. You'll then be able to place orders, track purchases, and save your favorite items.",
        },
        {
          question: "I forgot my password. What should I do?",
          answer:
            "Click 'Forgot Password' on the sign-in page, enter your email address, and we'll send you a password reset link. Follow the instructions in the email to create a new password.",
        },
        {
          question: "Is my personal information secure?",
          answer:
            "We use industry-standard encryption to protect your data. We never share your personal information with third parties without your consent, except as required for order fulfillment.",
        },
        {
          question: "Can I delete my account?",
          answer:
            "Yes, you can delete your account anytime by contacting our support team. Please note that this action is irreversible and will remove all your order history and saved items.",
        },
      ],
    },
    {
      id: "vendors",
      name: "Vendors & Selling",
      icon: "🏪",
      faqs: [
        {
          question: "How can I become a vendor?",
          answer:
            "Visit our 'Become a Vendor' page, fill out the application form with your business details, and submit required documents. Our team will review your application within 3-5 business days.",
        },
        {
          question: "What are the requirements to sell on your platform?",
          answer:
            "You must be a Nigerian business or individual, have authentic Nigerian products, provide business registration documents, and agree to our quality standards and terms of service.",
        },
        {
          question: "What commission do you charge vendors?",
          answer:
            "We charge a competitive commission rate that varies by product category. Detailed commission information is provided during the vendor onboarding process.",
        },
        {
          question: "How do vendors receive payments?",
          answer:
            "Vendors receive payments weekly via bank transfer after deducting our commission and applicable fees. We provide detailed sales reports and payment summaries.",
        },
      ],
    },
  ]

  const filteredFAQs = faqCategories
    .map((category) => ({
      ...category,
      faqs: category.faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      ),
    }))
    .filter((category) => category.faqs.length > 0)

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-600 to-green-600 text-white py-16">
          <div className="container mx-auto px-4 text-center">
            <div className="mb-6">
              <HelpCircle className="h-16 w-16 mx-auto mb-4" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl mb-8 max-w-2xl mx-auto">
              Find answers to common questions about shopping, shipping, and selling on KNITTED_GOURMET
            </p>
            <div className="max-w-md mx-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <Input
                  type="search"
                  placeholder="Search FAQs..."
                  className="pl-10 pr-4 py-3 text-black"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </div>
        </section>

        <div className="container mx-auto px-4 py-12">
          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl mb-2">⚡</div>
                <h3 className="font-semibold mb-1">Quick Answers</h3>
                <p className="text-sm text-muted-foreground">Most questions answered instantly</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl mb-2">🇳🇬</div>
                <h3 className="font-semibold mb-1">Nigeria-Focused</h3>
                <p className="text-sm text-muted-foreground">Tailored for Nigerian customers</p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="pt-6">
                <div className="text-3xl mb-2">📞</div>
                <h3 className="font-semibold mb-1">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">Always here to help you</p>
              </CardContent>
            </Card>
          </div>

          {/* FAQ Categories */}
          <div className="space-y-8">
            {filteredFAQs.map((category) => (
              <Card key={category.id}>
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <span className="text-2xl">{category.icon}</span>
                    {category.name}
                    <Badge variant="secondary">{category.faqs.length}</Badge>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <Accordion type="single" collapsible className="w-full">
                    {category.faqs.map((faq, index) => (
                      <AccordionItem key={index} value={`${category.id}-${index}`}>
                        <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                        <AccordionContent className="text-muted-foreground">{faq.answer}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredFAQs.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No FAQs found</h3>
              <p className="text-muted-foreground mb-4">
                Try searching with different keywords or browse all categories
              </p>
              <Button onClick={() => setSearchQuery("")}>Clear Search</Button>
            </div>
          )}

          {/* Contact Section */}
          <Card className="mt-12">
            <CardHeader className="text-center">
              <CardTitle>Still Need Help?</CardTitle>
              <CardDescription>Can't find what you're looking for? Our support team is here to help!</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button variant="outline" className="h-auto p-4 bg-transparent" asChild>
                  <Link href="/contact">
                    <div className="text-center">
                      <MessageCircle className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium">Live Chat</div>
                      <div className="text-sm text-muted-foreground">Chat with our team</div>
                    </div>
                  </Link>
                </Button>
                <Button variant="outline" className="h-auto p-4 bg-transparent" asChild>
                  <a href="mailto:support@knittedgourmet.ng">
                    <div className="text-center">
                      <Mail className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium">Email Support</div>
                      <div className="text-sm text-muted-foreground">Get help via email</div>
                    </div>
                  </a>
                </Button>
                <Button variant="outline" className="h-auto p-4 bg-transparent" asChild>
                  <a href="tel:+2348123456789">
                    <div className="text-center">
                      <Phone className="h-6 w-6 mx-auto mb-2" />
                      <div className="font-medium">Phone Support</div>
                      <div className="text-sm text-muted-foreground">Call us directly</div>
                    </div>
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  )
}
