import { NextResponse } from "next/server"
import { getFeaturedProducts, getAllProducts } from "@/lib/database/products"

export async function GET() {
  try {
    const featuredProducts = await getFeaturedProducts()
    const allProducts = await getAllProducts()

    return NextResponse.json({
      success: true,
      count: allProducts.length,
      featured: featuredProducts.length,
      sample: allProducts.slice(0, 3),
    })
  } catch (error) {
    console.error("Products test error:", error)
    return NextResponse.json({ error: "Failed to test products" }, { status: 500 })
  }
}
