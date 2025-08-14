import { createServerClient } from "@/lib/supabase/server"

export interface Product {
  id: number
  name: string
  slug: string
  description?: string
  short_description?: string
  price_naira: number
  compare_price_naira?: number
  sku?: string
  quantity: number
  is_active: boolean
  is_featured: boolean
  created_at: string
  updated_at: string
  vendor_id: number
  category_id: number
  vendor_profiles?: {
    business_name: string
    user_id: number
  }
  categories?: {
    name: string
    slug: string
  }
  product_images?: {
    image_url: string
    alt_text?: string
    is_primary: boolean
  }[]
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      vendor_profiles!inner(business_name, user_id),
      categories(name, slug),
      product_images(image_url, alt_text, is_primary)
    `)
    .eq("is_active", true)
    .eq("is_featured", true)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("Error fetching featured products:", error)
    return []
  }

  return data || []
}

export async function getAllProducts(options?: {
  category?: string
  search?: string
  sortBy?: string
  limit?: number
  offset?: number
}): Promise<{ products: Product[]; total: number }> {
  const supabase = createServerClient()

  let query = supabase
    .from("products")
    .select(
      `
      *,
      vendor_profiles!inner(business_name, user_id),
      categories(name, slug),
      product_images(image_url, alt_text, is_primary)
    `,
      { count: "exact" },
    )
    .eq("is_active", true)

  // Apply filters
  if (options?.category && options.category !== "all") {
    query = query.eq("categories.slug", options.category)
  }

  if (options?.search) {
    query = query.or(`name.ilike.%${options.search}%,vendor_profiles.business_name.ilike.%${options.search}%`)
  }

  // Apply sorting
  switch (options?.sortBy) {
    case "price-low":
      query = query.order("price_naira", { ascending: true })
      break
    case "price-high":
      query = query.order("price_naira", { ascending: false })
      break
    case "newest":
      query = query.order("created_at", { ascending: false })
      break
    default:
      query = query.order("is_featured", { ascending: false }).order("created_at", { ascending: false })
  }

  // Apply pagination
  if (options?.limit) {
    query = query.limit(options.limit)
  }
  if (options?.offset) {
    query = query.range(options.offset, options.offset + (options.limit || 10) - 1)
  }

  const { data, error, count } = await query

  if (error) {
    console.error("Error fetching products:", error)
    return { products: [], total: 0 }
  }

  return { products: data || [], total: count || 0 }
}

export async function getProductById(id: number): Promise<Product | null> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("products")
    .select(`
      *,
      vendor_profiles!inner(business_name, user_id),
      categories(name, slug),
      product_images(image_url, alt_text, is_primary, sort_order)
    `)
    .eq("id", id)
    .eq("is_active", true)
    .single()

  if (error) {
    console.error("Error fetching product:", error)
    return null
  }

  return data
}

export async function getCategories() {
  const supabase = createServerClient()

  const { data, error } = await supabase.from("categories").select("*").eq("is_active", true).order("name")

  if (error) {
    console.error("Error fetching categories:", error)
    return []
  }

  return data || []
}
