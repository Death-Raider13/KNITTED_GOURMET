import { NextResponse } from "next/server"
import { getHomepageStats } from "@/lib/database/homepage"

export async function GET() {
  try {
    const stats = await getHomepageStats()

    return NextResponse.json({
      success: true,
      stats,
    })
  } catch (error) {
    console.error("Stats test error:", error)
    return NextResponse.json({ error: "Failed to test stats" }, { status: 500 })
  }
}
