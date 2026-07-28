'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { getProduct, type Product } from '@/lib/products'

type CartLine = { id: string; qty: number }

export type CartItem = { product: Product; qty: number }

type CartContextValue = {
  items: CartItem[]
  count: number
  subtotal: number
  savings: number
  add: (id: string, qty?: number) => void
  setQty: (id: string, qty: number) => void
  remove: (id: string) => void
  clear: () => void
  qtyOf: (id: string) => number
  ready: boolean
}

const CartContext = createContext<CartContextValue | null>(null)

const STORAGE_KEY = 'kyro-cart-v1'

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY)
      if (raw) {
        const parsed = JSON.parse(raw)
        if (Array.isArray(parsed)) setLines(parsed)
      }
    } catch {
      // ignore malformed storage
    }
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(lines))
    } catch {
      // storage unavailable
    }
  }, [lines, ready])

  const add = useCallback((id: string, qty = 1) => {
    setLines((prev) => {
      const existing = prev.find((l) => l.id === id)
      if (existing) {
        return prev.map((l) =>
          l.id === id ? { ...l, qty: Math.min(l.qty + qty, 99) } : l,
        )
      }
      return [...prev, { id, qty }]
    })
  }, [])

  const setQty = useCallback((id: string, qty: number) => {
    setLines((prev) =>
      qty <= 0
        ? prev.filter((l) => l.id !== id)
        : prev.map((l) => (l.id === id ? { ...l, qty: Math.min(qty, 99) } : l)),
    )
  }, [])

  const remove = useCallback((id: string) => {
    setLines((prev) => prev.filter((l) => l.id !== id))
  }, [])

  const clear = useCallback(() => setLines([]), [])

  const items = useMemo(
    () =>
      lines
        .map((l) => {
          const product = getProduct(l.id)
          return product ? { product, qty: l.qty } : null
        })
        .filter((i): i is CartItem => i !== null),
    [lines],
  )

  const value = useMemo<CartContextValue>(() => {
    const count = items.reduce((sum, i) => sum + i.qty, 0)
    const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0)
    const savings = items.reduce(
      (sum, i) => sum + (i.product.mrp - i.product.price) * i.qty,
      0,
    )
    return {
      items,
      count,
      subtotal,
      savings,
      add,
      setQty,
      remove,
      clear,
      qtyOf: (id: string) => items.find((i) => i.product.id === id)?.qty ?? 0,
      ready,
    }
  }, [items, add, setQty, remove, clear, ready])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within a CartProvider')
  return ctx
}
