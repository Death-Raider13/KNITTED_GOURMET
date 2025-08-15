import { NextResponse } from "next/server"
import { getSpotlightVendors } from "@/lib/database/homepage"

export async function GET() {
  try {
    const vendors = await getSpotlightVendors()

    return NextResponse.json({
      success: true,
      count: vendors.length,
      vendors: vendors.map((vendor) => ({
        name: vendor.name,
        location: vendor.location,
        rating: vendor.rating,
        products: vendor.products,
      })),
    })
  } catch (error) {
    console.error("Vendors test error:", error)
    return NextResponse.json({ error: "Failed to test vendors" }, { status: 500 })
  }
}
