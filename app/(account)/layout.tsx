import Link from 'next/link'
import { Package, Heart, MapPin, FileText, User, Settings } from 'lucide-react'

const sidebarLinks = [
  { label: 'Dashboard', href: '/account/dashboard', icon: Package },
  { label: 'Orders', href: '/account/orders', icon: Package },
  { label: 'Wishlist', href: '/account/wishlist', icon: Heart },
  { label: 'Addresses', href: '/account/addresses', icon: MapPin },
  { label: 'Reviews', href: '/account/reviews', icon: FileText },
  { label: 'Profile', href: '/account/profile', icon: User },
  { label: 'Settings', href: '/account/settings', icon: Settings },
]

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-24">
              <h3 className="font-bold text-lg text-foreground mb-4">My Account</h3>
              <nav className="space-y-2">
                {sidebarLinks.map((link) => {
                  const Icon = link.icon
                  return (
                    <Link key={link.href} href={link.href}>
                      <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted transition text-sm font-semibold">
                        <Icon className="w-5 h-5" />
                        {link.label}
                      </button>
                    </Link>
                  )
                })}
              </nav>
            </div>
          </div>

          {/* Content */}
          <div className="md:col-span-3">{children}</div>
        </div>
      </div>
    </div>
  )
}
