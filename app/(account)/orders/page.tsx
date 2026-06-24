'use client'

import { orders } from '@/lib/mock-data'
import Link from 'next/link'
import { ChevronRight, Package, Truck, CheckCircle, Clock } from 'lucide-react'

const statusConfig = {
  pending: { icon: Clock, label: 'Pending', color: 'bg-yellow-100 text-yellow-800' },
  processing: { icon: Package, label: 'Processing', color: 'bg-blue-100 text-blue-800' },
  shipped: { icon: Truck, label: 'Shipped', color: 'bg-purple-100 text-purple-800' },
  delivered: { icon: CheckCircle, label: 'Delivered', color: 'bg-green-100 text-green-800' },
  cancelled: { icon: Package, label: 'Cancelled', color: 'bg-red-100 text-red-800' },
}

export default function OrdersPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">My Orders</h1>

        <div className="space-y-4">
          {orders.map((order) => {
            const config = statusConfig[order.status]
            const Icon = config.icon

            return (
              <div key={order.id} className="bg-white rounded-lg border border-border p-6 hover:shadow-md transition">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-start mb-4">
                  {/* Order Number & Date */}
                  <div>
                    <p className="text-sm text-muted-foreground">Order Number</p>
                    <p className="font-semibold text-foreground">{order.orderNumber}</p>
                    <p className="text-xs text-muted-foreground mt-1">{order.date}</p>
                  </div>

                  {/* Items */}
                  <div>
                    <p className="text-sm text-muted-foreground">Items</p>
                    <p className="font-semibold text-foreground">{order.items.length} item(s)</p>
                    <p className="text-xs text-muted-foreground mt-1">Total: ${order.total.toFixed(2)}</p>
                  </div>

                  {/* Status */}
                  <div>
                    <p className="text-sm text-muted-foreground mb-2">Status</p>
                    <div className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold w-fit ${config.color}`}>
                      <Icon className="w-4 h-4" />
                      {config.label}
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex justify-end">
                    <button className="text-primary hover:text-primary/80 transition flex items-center gap-1">
                      View Details
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Items Preview */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  {order.items.map((item) => (
                    <div key={item.id} className="w-12 h-12 bg-muted rounded-lg" />
                  ))}
                </div>
              </div>
            )
          })}
        </div>

        {orders.length === 0 && (
          <div className="text-center py-12">
            <Package className="w-16 h-16 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-lg text-muted-foreground mb-6">No orders yet</p>
            <Link href="/products">
              <button className="bg-primary text-white px-6 py-3 rounded-lg hover:bg-primary/90 transition font-semibold">
                Start Shopping
              </button>
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
