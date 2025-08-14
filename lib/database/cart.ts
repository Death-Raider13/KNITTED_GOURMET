import { createServerClient } from "@/lib/supabase/server"

export interface CartItem {
  id: number
  user_id: number
  product_id: number
  quantity: number
  created_at: string
  updated_at: string
  products: {
    id: number
    name: string
    price_naira: number
    compare_price_naira?: number
    quantity: number
    sku?: string
    vendor_profiles: {
      business_name: string
    }
    product_images: {
      image_url: string
      alt_text?: string
      is_primary: boolean
    }[]
  }
}

export interface Order {
  id: number
  user_id: number
  order_number: string
  status: string
  subtotal_naira: number
  tax_amount_naira: number
  shipping_amount_naira: number
  total_amount_naira: number
  payment_status: string
  payment_method?: string
  shipping_address: any
  billing_address?: any
  notes?: string
  created_at: string
  updated_at: string
}

export async function getCartItems(userId: number): Promise<CartItem[]> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("cart_items")
    .select(`
      *,
      products!inner(
        id,
        name,
        price_naira,
        compare_price_naira,
        quantity,
        sku,
        vendor_profiles!inner(business_name),
        product_images(image_url, alt_text, is_primary)
      )
    `)
    .eq("user_id", userId)
    .eq("products.is_active", true)
    .order("created_at", { ascending: false })

  if (error) {
    console.error("Error fetching cart items:", error)
    return []
  }

  return data || []
}

export async function addToCart(userId: number, productId: number, quantity = 1): Promise<boolean> {
  const supabase = createServerClient()

  // Check if item already exists in cart
  const { data: existingItem } = await supabase
    .from("cart_items")
    .select("*")
    .eq("user_id", userId)
    .eq("product_id", productId)
    .single()

  if (existingItem) {
    // Update quantity
    const { error } = await supabase
      .from("cart_items")
      .update({
        quantity: existingItem.quantity + quantity,
        updated_at: new Date().toISOString(),
      })
      .eq("id", existingItem.id)

    if (error) {
      console.error("Error updating cart item:", error)
      return false
    }
  } else {
    // Add new item
    const { error } = await supabase.from("cart_items").insert({
      user_id: userId,
      product_id: productId,
      quantity,
    })

    if (error) {
      console.error("Error adding to cart:", error)
      return false
    }
  }

  return true
}

export async function updateCartItemQuantity(userId: number, productId: number, quantity: number): Promise<boolean> {
  const supabase = createServerClient()

  if (quantity <= 0) {
    return removeFromCart(userId, productId)
  }

  const { error } = await supabase
    .from("cart_items")
    .update({
      quantity,
      updated_at: new Date().toISOString(),
    })
    .eq("user_id", userId)
    .eq("product_id", productId)

  if (error) {
    console.error("Error updating cart item quantity:", error)
    return false
  }

  return true
}

export async function removeFromCart(userId: number, productId: number): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId).eq("product_id", productId)

  if (error) {
    console.error("Error removing from cart:", error)
    return false
  }

  return true
}

export async function clearCart(userId: number): Promise<boolean> {
  const supabase = createServerClient()

  const { error } = await supabase.from("cart_items").delete().eq("user_id", userId)

  if (error) {
    console.error("Error clearing cart:", error)
    return false
  }

  return true
}

export async function createOrder(orderData: {
  userId: number
  cartItems: CartItem[]
  shippingInfo: any
  paymentMethod: string
  subtotal: number
  shipping: number
  total: number
}): Promise<{ success: boolean; orderNumber?: string; error?: string }> {
  const supabase = createServerClient()

  try {
    // Generate order number
    const orderNumber = `ORD-NG-${Date.now()}`

    // Create order
    const { data: order, error: orderError } = await supabase
      .from("orders")
      .insert({
        user_id: orderData.userId,
        order_number: orderNumber,
        status: "pending",
        subtotal_naira: orderData.subtotal,
        tax_amount_naira: 0,
        shipping_amount_naira: orderData.shipping,
        total_amount_naira: orderData.total,
        currency: "NGN",
        payment_status: "pending",
        payment_method: orderData.paymentMethod,
        shipping_address: orderData.shippingInfo,
        billing_address: orderData.shippingInfo,
      })
      .select()
      .single()

    if (orderError) {
      console.error("Error creating order:", orderError)
      return { success: false, error: "Failed to create order" }
    }

    // Create order items
    const orderItems = orderData.cartItems.map((item) => ({
      order_id: order.id,
      product_id: item.product_id,
      vendor_id: item.products.vendor_profiles ? 1 : null, // Would need to get actual vendor_id
      quantity: item.quantity,
      unit_price_naira: item.products.price_naira,
      total_price_naira: item.products.price_naira * item.quantity,
      product_name: item.products.name,
      product_sku: item.products.sku,
    }))

    const { error: itemsError } = await supabase.from("order_items").insert(orderItems)

    if (itemsError) {
      console.error("Error creating order items:", itemsError)
      return { success: false, error: "Failed to create order items" }
    }

    // Clear cart after successful order
    await clearCart(orderData.userId)

    return { success: true, orderNumber }
  } catch (error) {
    console.error("Error in createOrder:", error)
    return { success: false, error: "An unexpected error occurred" }
  }
}

export async function getOrderByNumber(orderNumber: string): Promise<any> {
  const supabase = createServerClient()

  const { data, error } = await supabase
    .from("orders")
    .select(`
      *,
      users(first_name, last_name, email),
      order_items(
        *,
        products(name, price_naira)
      )
    `)
    .eq("order_number", orderNumber)
    .single()

  if (error) {
    console.error("Error fetching order:", error)
    return null
  }

  return data
}
