"use client"

import type React from "react"
import { createContext, useContext, useEffect, useState } from "react"
import { getCartItems, addToCart, updateCartItemQuantity, removeFromCart, type CartItem } from "@/lib/database/cart"

interface CartContextType {
  items: CartItem[]
  loading: boolean
  addItem: (productId: number, quantity?: number) => Promise<boolean>
  updateQuantity: (productId: number, quantity: number) => Promise<boolean>
  removeItem: (productId: number) => Promise<boolean>
  clearCart: () => void
  getTotalItems: () => number
  getTotalPrice: () => number
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])
  const [loading, setLoading] = useState(true)
  const [userId, setUserId] = useState<number | null>(null)

  // In a real app, you'd get the user ID from your auth system
  useEffect(() => {
    // Mock user ID - replace with actual auth
    const mockUserId = 1
    setUserId(mockUserId)
  }, [])

  const refreshCart = async () => {
    if (!userId) return

    setLoading(true)
    try {
      const cartItems = await getCartItems(userId)
      setItems(cartItems)
    } catch (error) {
      console.error("Error refreshing cart:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    if (userId) {
      refreshCart()
    }
  }, [userId])

  const addItem = async (productId: number, quantity = 1): Promise<boolean> => {
    if (!userId) return false

    const success = await addToCart(userId, productId, quantity)
    if (success) {
      await refreshCart()
    }
    return success
  }

  const updateQuantity = async (productId: number, quantity: number): Promise<boolean> => {
    if (!userId) return false

    const success = await updateCartItemQuantity(userId, productId, quantity)
    if (success) {
      await refreshCart()
    }
    return success
  }

  const removeItem = async (productId: number): Promise<boolean> => {
    if (!userId) return false

    const success = await removeFromCart(userId, productId)
    if (success) {
      await refreshCart()
    }
    return success
  }

  const clearCartItems = () => {
    setItems([])
  }

  const getTotalItems = () => {
    return items.reduce((total, item) => total + item.quantity, 0)
  }

  const getTotalPrice = () => {
    return items.reduce((total, item) => total + item.products.price_naira * item.quantity, 0)
  }

  return (
    <CartContext.Provider
      value={{
        items,
        loading,
        addItem,
        updateQuantity,
        removeItem,
        clearCart: clearCartItems,
        getTotalItems,
        getTotalPrice,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const context = useContext(CartContext)
  if (context === undefined) {
    throw new Error("useCart must be used within a CartProvider")
  }
  return context
}
