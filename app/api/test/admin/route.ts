import { NextResponse } from "next/server"
import { getAdminStats, getRecentActivity } from "@/lib/database/admin"

export async function GET() {
  try {
    const stats = await getAdminStats()
    const activity = await getRecentActivity()

    return NextResponse.json({
      success: true,
      stats,
      recentActivity: activity.length,
    })
  } catch (error) {
    console.error("Admin test error:", error)
    return NextResponse.json({ error: "Failed to test admin data" }, { status: 500 })
  }
}
