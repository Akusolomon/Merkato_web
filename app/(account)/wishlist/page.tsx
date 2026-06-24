'use client'

import { useWishlist } from '@/contexts/WishlistContext'
import ProductCard from '@/components/products/ProductCard'
import Link from 'next/link'
import { Heart } from 'lucide-react'

export default function WishlistPage() {
  const { items: wishlistItems } = useWishlist()

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Wishlist</h1>

        {wishlistItems.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {wishlistItems.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <Heart className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg text-muted-foreground mb-6">Your wishlist is empty</p>
            <Link href="/products">
              <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition font-semibold">
                Browse Products
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
