import { type NextRequest, NextResponse } from "next/server"
import { submitContactForm } from "@/lib/database/contact"

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    // Validate required fields
    const { name, email, subject, category, message } = body

    if (!name || !email || !subject || !category || !message) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Submit to database
    const result = await submitContactForm(body)

    if (!result.success) {
      return NextResponse.json({ error: result.error }, { status: 500 })
    }

    return NextResponse.json({ message: "Contact form submitted successfully", data: result.data }, { status: 200 })
  } catch (error) {
    console.error("Contact form API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
