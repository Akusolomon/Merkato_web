'use client'

import { allProducts } from '@/lib/mock-data'
import ProductCard from '@/components/products/ProductCard'
import { motion } from 'framer-motion'
import Link from 'next/link'

export default function FeaturedProducts() {
  const featured = allProducts.slice(0, 8)

  return (
    <section className="py-16 md:py-24 bg-muted/50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Featured Products
            </h2>
            <p className="text-muted-foreground">
              Check out our handpicked selection of premium products
            </p>
          </motion.div>
          <Link
            href="/products"
            className="text-primary hover:text-primary/80 transition font-semibold hidden md:block"
          >
            View All →
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featured.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <div className="text-center mt-12 md:hidden">
          <Link href="/products">
            <button className="bg-primary text-white px-8 py-3 rounded-lg hover:bg-primary/90 transition font-semibold">
              View All Products
            </button>
          </Link>
        </div>
      </div>
    </section>
  )
}
