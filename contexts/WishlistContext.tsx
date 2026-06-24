'use client'

import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react'
import { Product, allProducts } from '@/lib/mock-data'

interface WishlistContextType {
  items: Product[]
  addToWishlist: (product: Product) => void
  removeFromWishlist: (productId: string) => void
  isInWishlist: (productId: string) => boolean
  wishlistCount: number
  clearWishlist: () => void
}

const WishlistContext = createContext<WishlistContextType | undefined>(undefined)

export function WishlistProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([])
  const [isHydrated, setIsHydrated] = useState(false)

  // Load from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('merkato_wishlist')
    if (savedWishlist) {
      try {
        const productIds = JSON.parse(savedWishlist)
        const wishlistItems = productIds
          .map((id: string) => allProducts.find((p) => p.id === id))
          .filter(Boolean)
        setItems(wishlistItems)
      } catch (e) {
        console.error('Error loading wishlist from localStorage:', e)
      }
    }
    setIsHydrated(true)
  }, [])

  // Save to localStorage whenever items change
  useEffect(() => {
    if (isHydrated) {
      localStorage.setItem('merkato_wishlist', JSON.stringify(items.map((item) => item.id)))
    }
  }, [items, isHydrated])

  const addToWishlist = (product: Product) => {
    setItems((prevItems) => {
      if (prevItems.some((item) => item.id === product.id)) {
        return prevItems
      }
      return [...prevItems, product]
    })
  }

  const removeFromWishlist = (productId: string) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== productId))
  }

  const isInWishlist = (productId: string) => {
    return items.some((item) => item.id === productId)
  }

  const wishlistCount = items.length

  const clearWishlist = () => {
    setItems([])
  }

  return (
    <WishlistContext.Provider
      value={{ items, addToWishlist, removeFromWishlist, isInWishlist, wishlistCount, clearWishlist }}
    >
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const context = useContext(WishlistContext)
  if (context === undefined) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
