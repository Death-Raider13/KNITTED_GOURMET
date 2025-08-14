import { createServerClient } from "@/lib/supabase/server"

export interface AdminStats {
  totalUsers: number
  totalOrders: number
  totalRevenue: number
  growthRate: number
  pendingVendors: number
  activeVendors: number
  totalProducts: number
  systemAlerts: number
  ordersToday: number
}

export interface RecentActivity {
  id: string
  type: "vendor_application" | "order" | "system" | "user_registration"
  title: string
  description: string
  status: "pending" | "completed" | "scheduled" | "failed"
  created_at: string
}

export interface PendingVendor {
  id: number
  business_name: string
  business_description?: string
  business_phone?: string
  state?: string
  city?: string
  cac_number?: string
  tin_number?: string
  created_at: string
  users: {
    first_name: string
    last_name: string
    email: string
    phone?: string
  }
}

export interface AdminUser {
  id: number
  email: string
  first_name: string
  last_name: string
  phone?: string
  role: string
  is_verified: boolean
  created_at: string
}

export interface AdminOrder {
  id: number
  order_number: string
  status: string
  total_amount_naira: number
  payment_status: string
  created_at: string
  users: {
    first_name: string
    last_name: string
    email: string
  }
  order_items: {
    quantity: number
    product_name: string
    unit_price_naira: number
  }[]
}

export async function validateAdminKey(keyHash: string): Promise<boolean> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("admin_keys")
    .select("*")
    .eq("key_hash", keyHash)
    .eq("is_active", true)
    .single()

  if (error || !data) {
    return false
  }

  // Check if key has expired
  if (data.expires_at && new Date(data.expires_at) < new Date()) {
    return false
  }

  return true
}

export async function getAdminStats(): Promise<AdminStats> {
  const supabase = createServerClient()

  try {
    // Get total users
    const { count: totalUsers } = await supabase.from("users").select("*", { count: "exact", head: true })

    // Get total orders
    const { count: totalOrders } = await supabase.from("orders").select("*", { count: "exact", head: true })

    // Get total revenue
    const { data: revenueData } = await supabase
      .from("orders")
      .select("total_amount_naira")
      .eq("payment_status", "paid")

    const totalRevenue = revenueData?.reduce((sum, order) => sum + order.total_amount_naira, 0) || 0

    // Get pending vendors
    const { count: pendingVendors } = await supabase
      .from("vendor_profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_approved", false)

    // Get active vendors
    const { count: activeVendors } = await supabase
      .from("vendor_profiles")
      .select("*", { count: "exact", head: true })
      .eq("is_approved", true)

    // Get total products
    const { count: totalProducts } = await supabase
      .from("products")
      .select("*", { count: "exact", head: true })
      .eq("is_active", true)

    // Get orders today
    const today = new Date().toISOString().split("T")[0]
    const { count: ordersToday } = await supabase
      .from("orders")
      .select("*", { count: "exact", head: true })
      .gte("created_at", `${today}T00:00:00`)
      .lt("created_at", `${today}T23:59:59`)

    // Calculate growth rate (mock for now - would need historical data)
    const growthRate = 12.5

    return {
      totalUsers: totalUsers || 0,
      totalOrders: totalOrders || 0,
      totalRevenue,
      growthRate,
      pendingVendors: pendingVendors || 0,
      activeVendors: activeVendors || 0,
      totalProducts: totalProducts || 0,
      systemAlerts: 0, // Would be calculated based on system health checks
      ordersToday: ordersToday || 0,
    }
  } catch (error) {
    console.error("Error fetching admin stats:", error)
    return {
      totalUsers: 0,
      totalOrders: 0,
      totalRevenue: 0,
      growthRate: 0,
      pendingVendors: 0,
      activeVendors: 0,
      totalProducts: 0,
      systemAlerts: 0,
      ordersToday: 0,
    }
  }
}

export async function getRecentActivity(): Promise<RecentActivity[]> {
  const supabase = createServerClient()

  try {
    // Get recent vendor applications
    const { data: vendorApps } = await supabase
      .from("vendor_profiles")
      .select(`
        id,
        business_name,
        is_approved,
        created_at,
        users(first_name, last_name)
      `)
      .order("created_at", { ascending: false })
      .limit(3)

    // Get recent orders
    const { data: recentOrders } = await supabase
      .from("orders")
      .select(`
        id,
        order_number,
        total_amount_naira,
        status,
        created_at,
        users(first_name, last_name)
      `)
      .order("created_at", { ascending: false })
      .limit(3)

    const activities: RecentActivity[] = []

    // Add vendor applications
    vendorApps?.forEach((vendor) => {
      activities.push({
        id: `vendor-${vendor.id}`,
        type: "vendor_application",
        title: "New vendor application",
        description: vendor.business_name,
        status: vendor.is_approved ? "completed" : "pending",
        created_at: vendor.created_at,
      })
    })

    // Add recent orders
    recentOrders?.forEach((order) => {
      activities.push({
        id: `order-${order.id}`,
        type: "order",
        title: "New order placed",
        description: `₦${order.total_amount_naira.toLocaleString()} - ${order.order_number}`,
        status: order.status === "delivered" ? "completed" : "pending",
        created_at: order.created_at,
      })
    })

    // Sort by date and return top 6
    return activities.sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()).slice(0, 6)
  } catch (error) {
    console.error("Error fetching recent activity:", error)
    return []
  }
}

export async function getPendingVendors(): Promise<PendingVendor[]> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("vendor_profiles")
    .select(`
      *,
      users(first_name, last_name, email, phone)
    `)
    .eq("is_approved", false)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching pending vendors:", error)
    return []
  }

  return data || []
}

export async function approveVendor(vendorId: number): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase.from("vendor_profiles").update({ is_approved: true }).eq("id", vendorId)

  if (error) {
    console.error("Error approving vendor:", error)
    return false
  }

  return true
}

export async function getAllUsers(limit = 50, offset = 0): Promise<{ users: AdminUser[]; total: number }> {
  const supabase = createServerClient()

  const { data, error, count } = await supabase
    .from("users")
    .select("*", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("Error fetching users:", error)
    return { users: [], total: 0 }
  }

  return { users: data || [], total: count || 0 }
}

export async function getAllOrders(limit = 50, offset = 0): Promise<{ orders: AdminOrder[]; total: number }> {
  const supabase = createServerClient()

  const { data, error, count } = await supabase
    .from("orders")
    .select(
      `
      *,
      users(first_name, last_name, email),
      order_items(quantity, product_name, unit_price_naira)
    `,
      { count: "exact" },
    )
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1)

  if (error) {
    console.error("Error fetching orders:", error)
    return { orders: [], total: 0 }
  }

  return { orders: data || [], total: count || 0 }
}
