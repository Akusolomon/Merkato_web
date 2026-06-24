'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Heart, ShoppingCart } from 'lucide-react'
import { Product } from '@/lib/mock-data'
import { motion } from 'framer-motion'
import { useCart } from '@/contexts/CartContext'
import { useWishlist } from '@/contexts/WishlistContext'
import { useToast } from '@/contexts/ToastContext'
import { useState } from 'react'

interface ProductCardProps {
  product: Product
  index?: number
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
  const { addToCart } = useCart()
  const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist()
  const { addToast } = useToast()
  const [isWishlisted, setIsWishlisted] = useState(isInWishlist(product.id))

  const handleAddToCart = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    addToCart(product, 1)
    addToast(`${product.name} added to cart!`, 'success')
  }

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault()
    e.stopPropagation()
    if (isWishlisted) {
      removeFromWishlist(product.id)
      setIsWishlisted(false)
      addToast(`${product.name} removed from wishlist`, 'info')
    } else {
      addToWishlist(product)
      setIsWishlisted(true)
      addToast(`${product.name} added to wishlist!`, 'success')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      viewport={{ once: true }}
    >
      <Link href={`/products/${product.id}`}>
        <div className="bg-white rounded-lg border border-border overflow-hidden hover:shadow-lg transition-shadow duration-300 h-full flex flex-col group">
          {/* Image Container */}
          <div className="relative w-full aspect-square bg-muted overflow-hidden">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-105 transition-transform duration-300"
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
            />
            
            {/* Discount Badge */}
            {discount > 0 && (
              <div className="absolute top-2 right-2 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-bold">
                -{discount}%
              </div>
            )}

            {/* Stock Badge */}
            {!product.inStock && (
              <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
                <span className="text-white font-semibold">Out of Stock</span>
              </div>
            )}

            {/* Wishlist Button */}
            <button
              onClick={handleWishlist}
              className={`absolute top-2 left-2 rounded-full p-2 shadow-md transition ${
                isWishlisted
                  ? 'bg-primary text-white'
                  : 'bg-white text-foreground hover:bg-primary hover:text-white'
              }`}
            >
              <Heart className="w-5 h-5" fill={isWishlisted ? 'currentColor' : 'none'} />
            </button>
          </div>

          {/* Product Info */}
          <div className="p-4 flex flex-col flex-1">
            <p className="text-xs text-muted-foreground mb-1">{product.brand}</p>
            
            <h3 className="font-semibold text-sm line-clamp-2 mb-2 group-hover:text-primary transition">
              {product.name}
            </h3>

            {/* Rating */}
            <div className="flex items-center gap-1 mb-3">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <span
                    key={i}
                    className={`text-xs ${
                      i < Math.floor(product.rating) ? 'text-accent' : 'text-muted'
                    }`}
                  >
                    ★
                  </span>
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.reviews})</span>
            </div>

            {/* Price */}
            <div className="flex items-center gap-2 mb-3">
              <span className="font-bold text-lg text-primary">{product.price.toFixed(2)} BIRR</span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-muted-foreground line-through">
                  {product.originalPrice.toFixed(2)} BIRR
                </span>
              )}
            </div>

            {/* Add to Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={!product.inStock}
              className="w-full bg-primary text-white rounded-lg py-2 hover:bg-primary/90 transition disabled:bg-muted disabled:text-muted-foreground flex items-center justify-center gap-2 font-semibold text-sm"
            >
              <ShoppingCart className="w-4 h-4" />
              Add to Cart
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}
