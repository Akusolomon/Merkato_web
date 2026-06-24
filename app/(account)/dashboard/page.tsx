'use client'

import { orders, wishlistItems } from '@/lib/mock-data'
import Link from 'next/link'
import { Package, Heart, MapPin, Settings } from 'lucide-react'

export default function DashboardPage() {
  const stats = [
    {
      icon: Package,
      label: 'Total Orders',
      value: orders.length,
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      icon: Heart,
      label: 'Wishlist Items',
      value: wishlistItems.length,
      color: 'text-accent',
      bg: 'bg-accent/10',
    },
    {
      icon: MapPin,
      label: 'Saved Addresses',
      value: 2,
      color: 'text-secondary',
      bg: 'bg-secondary/10',
    },
  ]

  const recentOrders = orders.slice(0, 3)

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {/* User Welcome */}
          <div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Welcome back, John!</h1>
            <p className="text-muted-foreground">Manage your account and orders</p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap gap-3 justify-end">
            <Link href="/account/profile">
              <button className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                <Settings className="w-4 h-4" />
                Account Settings
              </button>
            </Link>
            <Link href="/products">
              <button className="flex items-center gap-2 px-4 py-2 border border-border rounded-lg hover:bg-muted transition font-semibold">
                Continue Shopping
              </button>
            </Link>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat) => {
            const Icon = stat.icon
            return (
              <div key={stat.label} className="bg-white rounded-lg border border-border p-6">
                <div className={`${stat.bg} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p className="text-sm text-muted-foreground mb-1">{stat.label}</p>
                <p className="text-3xl font-bold text-foreground">{stat.value}</p>
              </div>
            )
          })}
        </div>

        {/* Recent Orders */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-foreground">Recent Orders</h2>
            <Link href="/account/orders" className="text-primary hover:underline">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentOrders.map((order) => (
              <div key={order.id} className="bg-white rounded-lg border border-border p-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-semibold text-foreground">{order.orderNumber}</span>
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full ${
                      order.status === 'delivered'
                        ? 'bg-primary/10 text-primary'
                        : order.status === 'shipped'
                          ? 'bg-accent/10 text-accent'
                          : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{order.date}</p>
                <p className="text-sm text-muted-foreground mb-4">{order.items.length} item(s)</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-foreground">${order.total.toFixed(2)}</span>
                  <Link href={`/account/orders`}>
                    <button className="text-primary hover:underline text-sm font-semibold">
                      Details →
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'My Orders', href: '/account/orders' },
            { label: 'Wishlist', href: '/account/wishlist' },
            { label: 'Saved Addresses', href: '/account/addresses' },
            { label: 'My Reviews', href: '/account/reviews' },
          ].map((link) => (
            <Link key={link.href} href={link.href}>
              <button className="w-full px-4 py-3 border border-border rounded-lg hover:bg-muted transition font-semibold text-foreground">
                {link.label}
              </button>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
