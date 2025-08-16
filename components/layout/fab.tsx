"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { MessageCircle, Phone, Mail, X, HelpCircle } from "lucide-react"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const contactOptions = [
    {
      icon: MessageCircle,
      label: "Live Chat",
      action: () => console.log("Opening live chat"),
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: Phone,
      label: "Call Us",
      action: () => window.open("tel:+2348001234567"),
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      icon: Mail,
      label: "Email",
      action: () => window.open("mailto:support@knittedgourmet.ng"),
      color: "bg-purple-600 hover:bg-purple-700",
    },
    {
      icon: HelpCircle,
      label: "FAQ",
      action: () => window.open("/faq", "_self"),
      color: "bg-orange-600 hover:bg-orange-700",
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Contact Options */}
      {isOpen && (
        <Card className="mb-4 shadow-lg border-green-100">
          <CardContent className="p-4">
            <div className="space-y-2">
              <h3 className="font-semibold text-sm mb-3">How can we help?</h3>
              {contactOptions.map((option, index) => {
                const IconComponent = option.icon
                return (
                  <Button
                    key={index}
                    variant="ghost"
                    className="w-full justify-start h-auto p-3 hover:bg-green-50"
                    onClick={option.action}
                  >
                    <div className={`p-2 rounded-full ${option.color} mr-3`}>
                      <IconComponent className="h-4 w-4 text-white" />
                    </div>
                    <span className="text-sm">{option.label}</span>
                  </Button>
                )
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Main FAB Button */}
      <Button
        size="lg"
        className={`rounded-full w-14 h-14 shadow-lg transition-all duration-300 ${
          isOpen ? "bg-red-600 hover:bg-red-700 rotate-45" : "bg-green-600 hover:bg-green-700"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  )
}
