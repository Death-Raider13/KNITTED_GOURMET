import { createClient } from "@supabase/supabase-js"

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("Missing Supabase environment variables")
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Server-side client for admin operations
export const createServerClient = () => {
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY!
  if (!serviceRoleKey) {
    throw new Error("Missing Supabase service role key")
  }
  return createClient(supabaseUrl, serviceRoleKey)
}

// Database types
export interface User {
  id: string
  email: string
  full_name: string
  user_type: "customer" | "vendor" | "admin"
  created_at: string
  updated_at: string
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  category: string
  vendor_id: string
  images: string[]
  stock_quantity: number
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface Vendor {
  id: string
  user_id: string
  business_name: string
  description: string
  location: string
  phone: string
  is_verified: boolean
  rating: number
  total_sales: number
  created_at: string
  updated_at: string
}

export interface Order {
  id: string
  user_id: string
  total_amount: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shipping_address: any
  payment_status: "pending" | "paid" | "failed"
  created_at: string
  updated_at: string
}
