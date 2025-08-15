import { NextResponse } from "next/server"
import { getCategoriesWithCounts } from "@/lib/database/homepage"

export async function GET() {
  try {
    const categories = await getCategoriesWithCounts()

    return NextResponse.json({
      success: true,
      count: categories.length,
      categories: categories.map((cat) => ({ name: cat.name, itemCount: cat.itemCount })),
    })
  } catch (error) {
    console.error("Categories test error:", error)
    return NextResponse.json({ error: "Failed to test categories" }, { status: 500 })
  }
}
