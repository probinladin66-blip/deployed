"use client"

import { createContext, useContext, useEffect, useState, useCallback, type ReactNode } from "react"
import { createClient } from "@/lib/supabase/client"
import type { CartItem, Ram } from "@/lib/types"

interface CartContextType {
  items: (CartItem & { ram: Ram })[]
  itemCount: number
  total: number
  isLoading: boolean
  addToCart: (ramId: string) => Promise<void>
  removeFromCart: (ramId: string) => Promise<void>
  clearCart: () => Promise<void>
  refreshCart: () => Promise<void>
}

const CartContext = createContext<CartContextType | undefined>(undefined)

function getSessionId(): string {
  if (typeof window === "undefined") return ""
  let sessionId = localStorage.getItem("cart_session_id")
  if (!sessionId) {
    sessionId = crypto.randomUUID()
    localStorage.setItem("cart_session_id", sessionId)
  }
  return sessionId
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<(CartItem & { ram: Ram })[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const supabase = createClient()

  const refreshCart = useCallback(async () => {
    const sessionId = getSessionId()
    if (!sessionId) return

    try {
      const { data, error } = await supabase
        .from("cart_items")
        .select(`
          *,
          ram:rams(*)
        `)
        .eq("session_id", sessionId)

      if (error) throw error
      setItems((data as (CartItem & { ram: Ram })[]) || [])
    } catch (error) {
      console.error("Error fetching cart:", error)
    } finally {
      setIsLoading(false)
    }
  }, [supabase])

  useEffect(() => {
    refreshCart()
  }, [refreshCart])

  const addToCart = async (ramId: string) => {
    const sessionId = getSessionId()
    try {
      const { error } = await supabase
        .from("cart_items")
        .upsert(
          { session_id: sessionId, ram_id: ramId, quantity: 1 },
          { onConflict: "session_id,ram_id" }
        )
      if (error) throw error
      await refreshCart()
    } catch (error) {
      console.error("Error adding to cart:", error)
    }
  }

  const removeFromCart = async (ramId: string) => {
    const sessionId = getSessionId()
    try {
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("session_id", sessionId)
        .eq("ram_id", ramId)
      if (error) throw error
      await refreshCart()
    } catch (error) {
      console.error("Error removing from cart:", error)
    }
  }

  const clearCart = async () => {
    const sessionId = getSessionId()
    try {
      const { error } = await supabase
        .from("cart_items")
        .delete()
        .eq("session_id", sessionId)
      if (error) throw error
      setItems([])
    } catch (error) {
      console.error("Error clearing cart:", error)
    }
  }

  const itemCount = items.length
  const total = items.reduce((sum, item) => sum + (item.ram?.price || 0), 0)

  return (
    <CartContext.Provider
      value={{
        items,
        itemCount,
        total,
        isLoading,
        addToCart,
        removeFromCart,
        clearCart,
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
