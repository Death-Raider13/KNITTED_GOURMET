import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"

export default function FAQPage() {
  const faqs = [
    {
      question: "What is KNITTED_GOURMET?",
      answer:
        "KNITTED_GOURMET is an online marketplace dedicated to bringing you authentic Nigerian confectioneries, exquisite crocheted bags, stylish clothing, and unique accessories, all handcrafted with love and care.",
    },
    {
      question: "How do I place an order?",
      answer:
        "To place an order, simply browse our 'Shop Now' page, add desired items to your cart, and proceed to checkout. You'll need to create an account or sign in to complete your purchase.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept various payment methods, including major credit/debit cards and other secure online payment options. Specific details will be provided at checkout.",
    },
    {
      question: "How long does shipping take?",
      answer:
        "Shipping times vary depending on your location and the product. Please refer to our 'Shipping Information' page for detailed estimates and policies.",
    },
    {
      question: "Can I return or exchange an item?",
      answer:
        "Yes, we have a return and exchange policy. Please visit our 'Returns & Exchange' page for full details on eligibility, procedures, and timelines.",
    },
    {
      question: "How can I track my order?",
      answer:
        "Once your order is shipped, you will receive a tracking number via email. You can use this number on our 'My Orders' page or the carrier's website to track your delivery.",
    },
    {
      question: "Do you offer international shipping?",
      answer:
        "Currently, we primarily serve customers within Nigeria. Please check our 'Shipping Information' page for any updates on international shipping availability.",
    },
    {
      question: "How can I become a vendor on KNITTED_GOURMET?",
      answer:
        "We welcome talented artisans and creators! Please visit our 'Vendor Signup' page to learn more about the application process and requirements.",
    },
  ]

  return (
    <div className="container mx-auto px-4 py-8 md:px-6 lg:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">Frequently Asked Questions</h1>
        <p className="mt-4 text-lg text-gray-600">
          Find answers to common questions about our products, orders, and services.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem key={index} value={`item-${index}`}>
              <AccordionTrigger className="text-left text-lg font-medium hover:no-underline">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-gray-700">{faq.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </div>
  )
}
