"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { MessageCircle, User, Plus, X } from "lucide-react"
import Link from "next/link"
import { cn } from "@/lib/utils"

export function FloatingActionButton() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <Popover open={isOpen} onOpenChange={setIsOpen}>
      <PopoverTrigger asChild>
        <Button
          className="fixed bottom-6 right-6 rounded-full p-4 shadow-lg transition-all duration-300 ease-in-out z-50"
          size="icon"
          aria-label="Open quick actions"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Plus className="h-6 w-6" />}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side="top"
        align="end"
        className={cn(
          "w-auto p-2 flex flex-col gap-2 transition-all duration-300 ease-in-out",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none",
        )}
      >
        <Button asChild variant="ghost" className="justify-start">
          <Link href="/ai-chat">
            <MessageCircle className="mr-2 h-4 w-4" /> AI Chat
          </Link>
        </Button>
        <Button asChild variant="ghost" className="justify-start">
          <Link href="/account/dashboard">
            <User className="mr-2 h-4 w-4" /> My Account
          </Link>
        </Button>
      </PopoverContent>
    </Popover>
  )
}
