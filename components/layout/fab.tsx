"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, Mail, X, HelpCircle } from "lucide-react"
import Link from "next/link"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  const actions = [
    {
      icon: MessageCircle,
      label: "Live Chat",
      href: "/contact",
      color: "bg-blue-600 hover:bg-blue-700",
    },
    {
      icon: Phone,
      label: "Call Us",
      href: "tel:+2348123456789",
      color: "bg-green-600 hover:bg-green-700",
    },
    {
      icon: Mail,
      label: "Email",
      href: "mailto:support@knittedgourmet.ng",
      color: "bg-purple-600 hover:bg-purple-700",
    },
    {
      icon: HelpCircle,
      label: "FAQ",
      href: "/faq",
      color: "bg-orange-600 hover:bg-orange-700",
    },
  ]

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Action Buttons */}
      <div
        className={`flex flex-col gap-3 mb-3 transition-all duration-300 ${
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}
      >
        {actions.map((action, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="bg-white px-3 py-2 rounded-lg shadow-lg border text-sm font-medium whitespace-nowrap">
              {action.label}
            </div>
            <Button size="icon" className={`h-12 w-12 rounded-full shadow-lg ${action.color}`} asChild>
              <Link href={action.href}>
                <action.icon className="h-5 w-5" />
              </Link>
            </Button>
          </div>
        ))}
      </div>

      {/* Main FAB */}
      <Button
        size="icon"
        className={`h-14 w-14 rounded-full shadow-lg transition-all duration-300 ${
          isOpen
            ? "bg-red-600 hover:bg-red-700 rotate-45"
            : "bg-gradient-to-r from-green-600 to-red-600 hover:from-green-700 hover:to-red-700"
        }`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </Button>
    </div>
  )
}
