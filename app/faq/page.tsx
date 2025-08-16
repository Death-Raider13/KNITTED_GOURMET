"use client"

import { useState } from "react"
import { Header } from "@/components/layout/header"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, MessageCircle, Phone, Mail, HelpCircle } from "lucide-react"

const faqCategories = [
  {
    id: "general",
    name: "General",
    icon: HelpCircle,
    faqs: [
      {
        question: "What is KNITTED_GOURMET?",
        answer:
          "KNITTED_GOURMET is Nigeria's premier online marketplace connecting local artisans with customers who appreciate authentic, handcrafted Nigerian products. We specialize in traditional confectioneries, crocheted bags, clothing, and accessories made by skilled craftspeople across Nigeria.",
      },
      {
        question: "How do I create an account?",
        answer:
          "Click on 'Sign Up' in the top right corner of our website. Fill in your details including name, email, and password. You'll receive a verification email to activate your account. Once verified, you can start shopping immediately.",
      },
      {
        question: "Is my personal information secure?",
        answer:
          "Yes, we take your privacy seriously. We use SSL encryption to protect your data and never share your personal information with third parties without your consent. Read our Privacy Policy for more details.",
      },
      {
        question: "Can I change or cancel my order?",
        answer:
          "You can modify or cancel your order within 30 minutes of placing it. After this time, your order may have already been processed by the vendor. Contact our support team immediately if you need to make changes.",
      },
    ],
  },
  {
    id: "shopping",
    name: "Shopping & Products",
    icon: Search,
    faqs: [
      {
        question: "How do I search for products?",
        answer:
          "Use the search bar at the top of the page to find specific products. You can also browse by categories like 'Nigerian Confectioneries', 'Crocheted Bags', 'Clothing', or 'Accessories'. Use filters to narrow down results by price, location, or vendor.",
      },
      {
        question: "Are all products authentic Nigerian-made?",
        answer:
          "Yes, all products on our platform are made by verified Nigerian artisans and vendors. We carefully vet each vendor to ensure they meet our quality and authenticity standards.",
      },
      {
        question: "How do I know if a product is in stock?",
        answer:
          "Product availability is shown on each product page. If an item is out of stock, you can add it to your wishlist to be notified when it becomes available again.",
      },
      {
        question: "Can I request custom products?",
        answer:
          "Many of our vendors offer custom orders. Look for the 'Custom Orders Available' badge on vendor profiles, or contact the vendor directly through their store page to discuss your requirements.",
      },
    ],
  },
  {
    id: "payment",
    name: "Payment & Pricing",
    icon: MessageCircle,
    faqs: [
      {
        question: "What payment methods do you accept?",
        answer:
          "We accept major credit/debit cards (Visa, Mastercard, Verve), bank transfers, and digital wallets including Paystack and Flutterwave. All payments are processed securely through our encrypted payment system.",
      },
      {
        question: "Are prices displayed in Nigerian Naira?",
        answer:
          "Yes, all prices are displayed in Nigerian Naira (₦). This makes it easy for our Nigerian customers to understand pricing without currency conversion confusion.",
      },
      {
        question: "Do you offer payment plans or installments?",
        answer:
          "Currently, we require full payment at checkout. However, we're working on introducing flexible payment options for larger purchases. Stay tuned for updates!",
      },
      {
        question: "Why was my payment declined?",
        answer:
          "Payment declines can happen for various reasons including insufficient funds, incorrect card details, or bank security measures. Please check your payment information and try again, or contact your bank if the issue persists.",
      },
    ],
  },
  {
    id: "shipping",
    name: "Shipping & Delivery",
    icon: Phone,
    faqs: [
      {
        question: "Do you deliver nationwide in Nigeria?",
        answer:
          "Yes, we deliver to all 36 states in Nigeria. Delivery times and costs may vary depending on your location. Lagos and Abuja typically have faster delivery times.",
      },
      {
        question: "How much does shipping cost?",
        answer:
          "Shipping costs vary by location and delivery speed. Standard delivery within Lagos is ₦1,000, while express delivery is ₦2,000. Interstate deliveries range from ₦1,500 to ₦3,000 depending on the destination.",
      },
      {
        question: "How long does delivery take?",
        answer:
          "Standard delivery takes 3-5 business days within Lagos and 5-7 business days for other states. Express delivery is available for 1-2 business days within major cities.",
      },
      {
        question: "Can I track my order?",
        answer:
          "Yes, once your order ships, you'll receive a tracking number via email and SMS. You can track your package on our website or through our delivery partner's tracking system.",
      },
      {
        question: "What if I'm not home during delivery?",
        answer:
          "Our delivery partners will attempt delivery up to 3 times. If unsuccessful, the package will be held at the nearest pickup location. You'll be notified with pickup details and location.",
      },
    ],
  },
  {
    id: "returns",
    name: "Returns & Refunds",
    icon: Mail,
    faqs: [
      {
        question: "What is your return policy?",
        answer:
          "We offer a 7-day return policy for most items. Products must be unused, in original packaging, and in the same condition as received. Perishable items like confectioneries cannot be returned for hygiene reasons.",
      },
      {
        question: "How do I return an item?",
        answer:
          "Contact our customer service team within 7 days of delivery. We'll provide a return authorization number and instructions. You can either schedule a pickup or drop off the item at designated locations.",
      },
      {
        question: "When will I receive my refund?",
        answer:
          "Refunds are processed within 5-7 business days after we receive and inspect the returned item. The refund will be credited to your original payment method.",
      },
      {
        question: "Can I exchange an item instead of returning it?",
        answer:
          "Yes, exchanges are possible if the vendor has the desired item in stock. Contact customer service to arrange an exchange. You may need to pay the difference if the new item costs more.",
      },
    ],
  },
  {
    id: "vendors",
    name: "Vendors & Sellers",
    icon: HelpCircle,
    faqs: [
      {
        question: "How do I become a vendor on KNITTED_GOURMET?",
        answer:
          "Visit our 'Become a Vendor' page and fill out the application form. You'll need to provide business information, product samples, and verification documents. Our team will review your application within 5-7 business days.",
      },
      {
        question: "What are the requirements to sell on your platform?",
        answer:
          "Vendors must be Nigerian citizens or businesses, create authentic handmade products, meet our quality standards, and provide proper business documentation. We also require product photos and detailed descriptions.",
      },
      {
        question: "How do vendors get paid?",
        answer:
          "Vendors receive payments weekly for completed orders. We transfer funds directly to their registered bank accounts after deducting our platform fee and any applicable charges.",
      },
      {
        question: "Can I contact vendors directly?",
        answer:
          "Yes, you can message vendors through their store pages. This is useful for asking questions about products, custom orders, or bulk purchases. Vendors typically respond within 24 hours.",
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const filteredFAQs = faqCategories.filter((category) => {
    if (selectedCategory !== "all" && category.id !== selectedCategory) return false

    if (searchQuery) {
      return category.faqs.some(
        (faq) =>
          faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
          faq.answer.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    }

    return true
  })

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1 py-8">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold mb-4 text-green-600">Frequently Asked Questions</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Find answers to common questions about shopping, shipping, returns, and more
            </p>
          </div>

          {/* Search */}
          <div className="max-w-md mx-auto mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search FAQs..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-8">
            <Button
              variant={selectedCategory === "all" ? "default" : "outline"}
              onClick={() => setSelectedCategory("all")}
              className={selectedCategory === "all" ? "bg-green-600 hover:bg-green-700" : ""}
            >
              All Categories
            </Button>
            {faqCategories.map((category) => {
              const IconComponent = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  onClick={() => setSelectedCategory(category.id)}
                  className={selectedCategory === category.id ? "bg-green-600 hover:bg-green-700" : ""}
                >
                  <IconComponent className="h-4 w-4 mr-2" />
                  {category.name}
                </Button>
              )
            })}
          </div>

          {/* FAQ Content */}
          <div className="max-w-4xl mx-auto">
            {filteredFAQs.length === 0 ? (
              <div className="text-center py-12">
                <HelpCircle className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">No FAQs found</h3>
                <p className="text-muted-foreground mb-4">
                  Try adjusting your search terms or browse different categories
                </p>
                <Button
                  onClick={() => {
                    setSearchQuery("")
                    setSelectedCategory("all")
                  }}
                >
                  Clear Search
                </Button>
              </div>
            ) : (
              <div className="space-y-8">
                {filteredFAQs.map((category) => {
                  const IconComponent = category.icon
                  return (
                    <Card key={category.id} className="border-green-100">
                      <CardContent className="p-6">
                        <div className="flex items-center gap-3 mb-6">
                          <div className="p-2 bg-green-100 rounded-lg">
                            <IconComponent className="h-6 w-6 text-green-600" />
                          </div>
                          <h2 className="text-2xl font-bold text-green-600">{category.name}</h2>
                        </div>

                        <Accordion type="single" collapsible className="w-full">
                          {category.faqs.map((faq, index) => (
                            <AccordionItem key={index} value={`${category.id}-${index}`}>
                              <AccordionTrigger className="text-left hover:text-green-600">
                                {faq.question}
                              </AccordionTrigger>
                              <AccordionContent className="text-muted-foreground leading-relaxed">
                                {faq.answer}
                              </AccordionContent>
                            </AccordionItem>
                          ))}
                        </Accordion>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            )}
          </div>

          {/* Contact Support */}
          <div className="mt-16 text-center">
            <Card className="max-w-2xl mx-auto border-green-100">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4">Still have questions?</h3>
                <p className="text-muted-foreground mb-6">
                  Can't find what you're looking for? Our customer support team is here to help.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button className="bg-green-600 hover:bg-green-700">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Live Chat
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  >
                    <Mail className="h-4 w-4 mr-2" />
                    Email Support
                  </Button>
                  <Button
                    variant="outline"
                    className="border-green-600 text-green-600 hover:bg-green-50 bg-transparent"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Call Us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
