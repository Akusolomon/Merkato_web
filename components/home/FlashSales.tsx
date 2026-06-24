'use client'

import { useState, useEffect } from 'react'
import { allProducts, promoData } from '@/lib/mock-data'
import ProductCard from '@/components/products/ProductCard'
import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

interface TimeLeft {
  hours: number
  minutes: number
  seconds: number
}

export default function FlashSales() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ hours: 0, minutes: 0, seconds: 0 })
  const flashSaleProducts = allProducts.slice(0, 4)

  useEffect(() => {
    const calculateTimeLeft = () => {
      const endTime = new Date(promoData.flashSaleEndsAt).getTime()
      const now = new Date().getTime()
      const difference = endTime - now

      if (difference > 0) {
        setTimeLeft({
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        })
      }
    }

    calculateTimeLeft()
    const timer = setInterval(calculateTimeLeft, 1000)
    return () => clearInterval(timer)
  }, [])

  const TimeBlock = ({ label, value }: { label: string; value: number }) => (
    <div className="flex flex-col items-center">
      <div className="bg-accent text-accent-foreground rounded-lg px-4 py-2 font-bold text-2xl min-w-20">
        {String(value).padStart(2, '0')}
      </div>
      <p className="text-xs text-muted-foreground mt-1">{label}</p>
    </div>
  )

  return (
    <section className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <div className="flex items-center gap-2 mb-4">
            <Zap className="w-6 h-6 text-accent" />
            <h2 className="text-3xl md:text-4xl font-bold text-foreground">
              Flash Sale
            </h2>
          </div>
          
          <p className="text-muted-foreground mb-6">
            Limited time offers on selected products - grab them before they&apos;re gone!
          </p>

          {/* Countdown Timer */}
          <div className="flex gap-4 items-center">
            <span className="text-sm font-semibold text-foreground">Offer ends in:</span>
            <div className="flex gap-2">
              <TimeBlock label="Hrs" value={timeLeft.hours} />
              <TimeBlock label="Min" value={timeLeft.minutes} />
              <TimeBlock label="Sec" value={timeLeft.seconds} />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {flashSaleProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
