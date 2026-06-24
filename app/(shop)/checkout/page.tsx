'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Check, Truck, CreditCard, MapPin, Package } from 'lucide-react'

type CheckoutStep = 'shipping' | 'delivery' | 'payment' | 'review' | 'success'

export default function CheckoutPage() {
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('shipping')
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    street: '',
    city: '',
    state: '',
    zipCode: '',
    deliveryMethod: 'standard',
    paymentMethod: 'card',
  })

  const cartTotal = 259.97
  const shipping = formData.deliveryMethod === 'standard' ? 10 : formData.deliveryMethod === 'express' ? 25 : 50
  const tax = cartTotal * 0.08
  const total = cartTotal + shipping + tax

  const steps = [
    { id: 'shipping', label: 'Shipping', icon: MapPin },
    { id: 'delivery', label: 'Delivery', icon: Truck },
    { id: 'payment', label: 'Payment', icon: CreditCard },
    { id: 'review', label: 'Review', icon: Package },
  ]

  const handleNext = () => {
    const stepOrder: CheckoutStep[] = ['shipping', 'delivery', 'payment', 'review']
    const currentIndex = stepOrder.indexOf(currentStep)
    if (currentIndex < stepOrder.length - 1) {
      setCurrentStep(stepOrder[currentIndex + 1])
    } else {
      setCurrentStep('success')
    }
  }

  const handlePrev = () => {
    const stepOrder: CheckoutStep[] = ['shipping', 'delivery', 'payment', 'review']
    const currentIndex = stepOrder.indexOf(currentStep)
    if (currentIndex > 0) {
      setCurrentStep(stepOrder[currentIndex - 1])
    }
  }

  if (currentStep === 'success') {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center py-12">
        <div className="max-w-md w-full text-center">
          <div className="bg-primary text-white rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-6">
            <Check className="w-12 h-12" />
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Order Confirmed!</h1>
          <p className="text-muted-foreground mb-8">
            Thank you for your purchase. Your order number is <span className="font-bold">ORD-2024-1234</span>
          </p>
          <div className="bg-muted rounded-lg p-6 mb-8">
            <p className="text-sm text-muted-foreground mb-2">Order Total</p>
            <p className="text-3xl font-bold text-primary">${total.toFixed(2)}</p>
          </div>
          <p className="text-sm text-muted-foreground mb-8">
            A confirmation email has been sent to your email address with order details and tracking information.
          </p>
          <Link href="/products">
            <button className="w-full bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-semibold mb-3">
              Continue Shopping
            </button>
          </Link>
          <Link href="/account/orders">
            <button className="w-full border border-border py-3 rounded-lg hover:bg-muted transition font-semibold">
              View Order
            </button>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-foreground mb-8">Checkout</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Checkout Form */}
          <div className="lg:col-span-2">
            {/* Progress Steps */}
            <div className="mb-8">
              <div className="flex items-center justify-between">
                {steps.map((step, index) => {
                  const stepIndex = steps.findIndex((s) => s.id === currentStep)
                  const isCompleted = steps.findIndex((s) => s.id === step.id) < stepIndex
                  const isActive = step.id === currentStep

                  return (
                    <div key={step.id} className="flex-1 flex items-center">
                      <div
                        className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                          isCompleted
                            ? 'bg-primary text-white'
                            : isActive
                              ? 'bg-primary text-white'
                              : 'bg-muted text-muted-foreground'
                        }`}
                      >
                        {isCompleted ? <Check className="w-5 h-5" /> : index + 1}
                      </div>
                      {index < steps.length - 1 && (
                        <div
                          className={`flex-1 h-1 mx-2 ${
                            isCompleted ? 'bg-primary' : 'bg-muted'
                          }`}
                        />
                      )}
                    </div>
                  )
                })}
              </div>
              <div className="flex items-center justify-between mt-4">
                {steps.map((step) => (
                  <span key={step.id} className="text-xs text-muted-foreground capitalize">
                    {step.label}
                  </span>
                ))}
              </div>
            </div>

            {/* Form Content */}
            <div className="bg-white rounded-lg border border-border p-6 mb-8">
              {currentStep === 'shipping' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground mb-6">Shipping Address</h2>
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text"
                      placeholder="Full Name"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="tel"
                      placeholder="Phone"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="Street Address"
                      value={formData.street}
                      onChange={(e) => setFormData({ ...formData, street: e.target.value })}
                      className="col-span-2 px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="City"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="State"
                      value={formData.state}
                      onChange={(e) => setFormData({ ...formData, state: e.target.value })}
                      className="px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                    <input
                      type="text"
                      placeholder="ZIP Code"
                      value={formData.zipCode}
                      onChange={(e) => setFormData({ ...formData, zipCode: e.target.value })}
                      className="px-4 py-2 border border-input rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                  </div>
                </div>
              )}

              {currentStep === 'delivery' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground mb-6">Delivery Method</h2>
                  {[
                    { id: 'standard', label: 'Standard Delivery', description: '5-7 business days', price: 10 },
                    { id: 'express', label: 'Express Delivery', description: '2-3 business days', price: 25 },
                    { id: 'overnight', label: 'Overnight Delivery', description: '1 business day', price: 50 },
                  ].map((method) => (
                    <label key={method.id} className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted transition">
                      <div className="flex items-start gap-4">
                        <input
                          type="radio"
                          name="delivery"
                          value={method.id}
                          checked={formData.deliveryMethod === method.id}
                          onChange={(e) => setFormData({ ...formData, deliveryMethod: e.target.value })}
                          className="mt-1"
                        />
                        <div className="flex-1">
                          <p className="font-semibold text-foreground">{method.label}</p>
                          <p className="text-sm text-muted-foreground">{method.description}</p>
                        </div>
                        <p className="font-semibold text-foreground">${method.price.toFixed(2)}</p>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {currentStep === 'payment' && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold text-foreground mb-6">Payment Method</h2>
                  {[
                    { id: 'card', label: 'Credit/Debit Card' },
                    { id: 'paypal', label: 'PayPal' },
                    { id: 'apple', label: 'Apple Pay' },
                    { id: 'google', label: 'Google Pay' },
                  ].map((method) => (
                    <label key={method.id} className="border border-border rounded-lg p-4 cursor-pointer hover:bg-muted transition">
                      <div className="flex items-center gap-4">
                        <input
                          type="radio"
                          name="payment"
                          value={method.id}
                          checked={formData.paymentMethod === method.id}
                          onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                        />
                        <span className="font-semibold text-foreground">{method.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              )}

              {currentStep === 'review' && (
                <div className="space-y-6">
                  <h2 className="text-xl font-bold text-foreground mb-6">Review Your Order</h2>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Shipping To:</p>
                    <p className="text-muted-foreground">{formData.fullName}</p>
                    <p className="text-muted-foreground">{formData.street}</p>
                    <p className="text-muted-foreground">{formData.city}, {formData.state} {formData.zipCode}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Delivery Method:</p>
                    <p className="text-muted-foreground capitalize">{formData.deliveryMethod}</p>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-2">Payment Method:</p>
                    <p className="text-muted-foreground capitalize">{formData.paymentMethod}</p>
                  </div>
                </div>
              )}
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-4">
              <button
                onClick={handlePrev}
                disabled={currentStep === 'shipping'}
                className="flex-1 border border-border py-3 rounded-lg hover:bg-muted transition disabled:opacity-50 disabled:cursor-not-allowed font-semibold"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                className="flex-1 bg-primary text-white py-3 rounded-lg hover:bg-primary/90 transition font-semibold"
              >
                {currentStep === 'review' ? 'Place Order' : 'Next'}
              </button>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg border border-border p-6 sticky top-24">
              <h3 className="font-bold text-foreground mb-4">Order Summary</h3>
              <div className="space-y-4 mb-6 pb-6 border-b border-border">
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Subtotal</span>
                  <span>${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Shipping</span>
                  <span>${shipping.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm text-muted-foreground">
                  <span>Tax</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-bold text-foreground">Total</span>
                <span className="text-2xl font-bold text-primary">${total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
