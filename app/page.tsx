import HeroBanner from '@/components/home/HeroBanner'
import CategoriesSection from '@/components/home/CategoriesSection'
import FeaturedProducts from '@/components/home/FeaturedProducts'
import FlashSales from '@/components/home/FlashSales'
import NewsletterSection from '@/components/home/NewsletterSection'

export default function Home() {
  return (
    <>
      <HeroBanner />
      <CategoriesSection />
      <FeaturedProducts />
      <FlashSales />
      <NewsletterSection />
    </>
  )
}
