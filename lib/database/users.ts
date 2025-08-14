import { createServerClient } from "@/lib/supabase/server"

export interface UserProfile {
  id: string
  email: string
  first_name: string
  last_name: string
  phone?: string
  created_at: string
  updated_at: string
  is_verified: boolean
}

export interface UserOrder {
  id: number
  order_number: string
  status: string
  total_amount_naira: number
  payment_status: string
  created_at: string
  order_items: {
    id: number
    quantity: number
    product_name: string
    unit_price_naira: number
    total_price_naira: number
  }[]
}

export interface UserAddress {
  id: number
  user_id: string
  type: "shipping" | "billing"
  first_name: string
  last_name: string
  phone: string
  address_line_1: string
  address_line_2?: string
  city: string
  state: string
  lga?: string
  postal_code?: string
  landmark?: string
  is_default: boolean
  created_at: string
}

export interface UserStats {
  totalOrders: number
  totalSpent: number
  wishlistItems: number
  averageRating: number
}

export async function getUserProfile(userId: string): Promise<UserProfile | null> {
  const supabase = createServerClient()

  const { data, error } = await supabase.from("users").select("*").eq("id", userId).single()

  if (error) {
    console.error("Error fetching user profile:", error)
    return null
  }

  return data
}

export async function updateUserProfile(userId: string, updates: Partial<UserProfile>): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase
    .from("users")
    .update({
      ...updates,
      updated_at: new Date().toISOString(),
    })
    .eq("id", userId)

  if (error) {
    console.error("Error updating user profile:", error)
    return false
  }

  return true
}

export async function getUserOrders(userId: string, limit = 10): Promise<UserOrder[]> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      order_items(
        id,
        quantity,
        product_name,
        unit_price_naira,
        total_price_naira
      )
    `)
    .eq("user_id", userId)
    .order("created_at", { ascending: false })
    .limit(limit)

  if (error) {
    console.error("Error fetching user orders:", error)
    return []
  }

  return data || []
}

export async function getUserStats(userId: string): Promise<UserStats> {
  const supabase = createServerClient()

  try {
    // Get total orders
    const { count: totalOrders } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)

    // Get total spent
    const { data: orders } = await supabase
      .from("orders")
      .select("total_amount_naira")
      .eq("user_id", userId)
      .eq("payment_status", "paid")

    const totalSpent = orders?.reduce((sum, order) => sum + order.total_amount_naira, 0) || 0

    // Get wishlist items count (assuming we have a wishlist table)
    const { count: wishlistItems } = await supabase
      .from("cart_items")
      .select("*", { count: "exact", head: true })
      .eq("user_id", userId)

    return {
      totalOrders: totalOrders || 0,
      totalSpent,
      wishlistItems: wishlistItems || 0,
      averageRating: 4.8, // Mock rating - would need reviews system
    }
  } catch (error) {
    console.error("Error fetching user stats:", error)
    return {
      totalOrders: 0,
      totalSpent: 0,
      wishlistItems: 0,
      averageRating: 0,
    }
  }
}

export async function getUserAddresses(userId: string): Promise<UserAddress[]> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("user_addresses")
    .select("*")
    .eq("user_id", userId)
    .order("is_default", { ascending: false })
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching user addresses:", error)
    return []
  }

  return data || []
}

export async function addUserAddress(
  userId: string,
  address: Omit<UserAddress, "id" | "user_id" | "created_at">,
): Promise<boolean> {
  const supabase = createServerClient()

  // If this is set as default, unset other defaults first
  if (address.is_default) {
    await supabase.from("user_addresses").update({ is_default: false }).eq("user_id", userId)
  }

  const { error } = await supabase.from("user_addresses").insert({
    ...address,
    user_id: userId,
  })

  if (error) {
    console.error("Error adding user address:", error)
    return false
  }

  return true
}

export async function updateUserAddress(addressId: number, updates: Partial<UserAddress>): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase.from("user_addresses").update(updates).eq("id", addressId)

  if (error) {
    console.error("Error updating user address:", error)
    return false
  }

  return true
}

export async function deleteUserAddress(addressId: number): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase.from("user_addresses").delete().eq("id", addressId)

  if (error) {
    console.error("Error deleting user address:", error)
    return false
  }

  return true
}

export async function getWishlistItems(userId: string): Promise<any[]> {
  const supabase = createServerClient()

  // For now, we'll use cart items as wishlist items
  // In a real app, you'd have a separate wishlist table
  const { data, error } = await supabase
    .from("cart_items")
    .select(`
      *,
      products(
        id,
        name,
        price_naira,
        product_images(image_url, alt_text, is_primary)
      )
    `)
    .eq("user_id", userId)
    .limit(10)

  if (error) {
    console.error("Error fetching wishlist items:", error)
    return []
  }

  return data || []
}
