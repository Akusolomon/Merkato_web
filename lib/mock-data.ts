export interface Product {
  id: string
  name: string
  category: string
  price: number
  originalPrice: number
  image: string
  rating: number
  reviews: number
  inStock: boolean
  brand: string
  description: string
  sku: string
  specifications: Record<string, string>
}

export interface Review {
  id: string
  productId: string
  author: string
  rating: number
  title: string
  content: string
  date: string
  helpful: number
}

export interface Order {
  id: string
  orderNumber: string
  date: string
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
  items: OrderItem[]
  total: number
  shippingAddress: Address
  trackingNumber?: string
}

export interface OrderItem {
  id: string
  productId: string
  productName: string
  quantity: number
  price: number
  image: string
}

export interface Address {
  id: string
  fullName: string
  phone: string
  street: string
  city: string
  state: string
  zipCode: string
  country: string
  isDefault: boolean
}

export interface Category {
  id: string
  name: string
  image: string
  productCount: number
}

export const categories: Category[] = [
  { id: '1', name: 'Electronics', image: '/images/categories/electronics.png', productCount: 245 },
  { id: '2', name: 'Fashion', image: '/images/categories/fashion.png', productCount: 389 },
  { id: '3', name: 'Groceries', image: '/images/categories/groceries.png', productCount: 567 },
  { id: '4', name: 'Beauty', image: '/images/categories/beauty.png', productCount: 234 },
  { id: '5', name: 'Household', image: '/images/categories/household.png', productCount: 456 },
  { id: '6', name: 'Accessories', image: '/images/categories/accessories.png', productCount: 312 },
]

export const products: Product[] = [
  {
    id: '1',
    name: 'Premium Wireless Headphones',
    category: 'Electronics',
    price: 89.99,
    originalPrice: 129.99,
    image: '/images/products/headphones.png',
    rating: 4.8,
    reviews: 256,
    inStock: true,
    brand: 'AudioPro',
    description: 'High-quality wireless headphones with active noise cancellation and 30-hour battery life.',
    sku: 'HP-001',
    specifications: {
      'Battery Life': '30 hours',
      'Connectivity': 'Bluetooth 5.0',
      'Noise Cancellation': 'Active ANC',
      'Weight': '250g',
    },
  },
  {
    id: '2',
    name: '4K Ultra HD Monitor',
    category: 'Electronics',
    price: 299.99,
    originalPrice: 399.99,
    image: '/images/products/monitor.png',
    rating: 4.6,
    reviews: 189,
    inStock: true,
    brand: 'TechDisplay',
    description: '32-inch 4K UHD monitor with HDR support and USB-C connectivity.',
    sku: 'MON-002',
    specifications: {
      'Resolution': '4K (3840x2160)',
      'Screen Size': '32 inches',
      'Panel Type': 'IPS',
      'Refresh Rate': '60Hz',
    },
  },
  {
    id: '3',
    name: 'Premium Coffee Maker',
    category: 'Household',
    price: 149.99,
    originalPrice: 199.99,
    image: '/images/products/coffee-maker.png',
    rating: 4.7,
    reviews: 423,
    inStock: true,
    brand: 'BrewMaster',
    description: 'Programmable coffee maker with thermal carafe and integrated grinder.',
    sku: 'CM-003',
    specifications: {
      'Capacity': '12 cups',
      'Features': 'Programmable Timer',
      'Material': 'Stainless Steel',
      'Warranty': '2 years',
    },
  },
  {
    id: '4',
    name: 'Organic Cotton T-Shirt',
    category: 'Fashion',
    price: 29.99,
    originalPrice: 49.99,
    image: '/images/products/tshirt.png',
    rating: 4.5,
    reviews: 312,
    inStock: true,
    brand: 'EcoWear',
    description: '100% organic cotton t-shirt with comfortable fit and vibrant colors.',
    sku: 'TS-004',
    specifications: {
      'Material': '100% Organic Cotton',
      'Fit': 'Relaxed',
      'Care': 'Machine wash cold',
      'Available Colors': '8',
    },
  },
  {
    id: '5',
    name: 'Smart Fitness Watch',
    category: 'Electronics',
    price: 199.99,
    originalPrice: 299.99,
    image: '/images/products/smartwatch.png',
    rating: 4.7,
    reviews: 567,
    inStock: true,
    brand: 'FitTech',
    description: 'Advanced fitness tracking with heart rate monitor, sleep tracking, and GPS.',
    sku: 'SW-005',
    specifications: {
      'Display': 'AMOLED',
      'Battery': '5 days',
      'Water Resistance': '5ATM',
      'Features': 'Heart Rate, GPS, Sleep Tracking',
    },
  },
  {
    id: '6',
    name: 'Ultra-Soft Pillow Set',
    category: 'Household',
    price: 59.99,
    originalPrice: 89.99,
    image: '/images/products/pillows.png',
    rating: 4.6,
    reviews: 234,
    inStock: true,
    brand: 'CloudComfort',
    description: 'Set of 2 ultra-soft pillows with memory foam and cooling gel.',
    sku: 'PS-006',
    specifications: {
      'Material': 'Memory Foam',
      'Quantity': '2 pillows',
      'Size': 'Standard',
      'Hypoallergenic': 'Yes',
    },
  },
  {
    id: '7',
    name: 'Premium Skincare Set',
    category: 'Beauty',
    price: 79.99,
    originalPrice: 119.99,
    image: '/images/products/skincare.png',
    rating: 4.8,
    reviews: 445,
    inStock: true,
    brand: 'GlowEssence',
    description: '5-piece luxury skincare set with natural ingredients and proven results.',
    sku: 'SK-007',
    specifications: {
      'Set Contents': '5 items',
      'Skin Type': 'All Types',
      'Key Ingredients': 'Hyaluronic Acid, Retinol',
      'Dermatologist Tested': 'Yes',
    },
  },
  {
    id: '8',
    name: 'Elegant Sunglasses',
    category: 'Accessories',
    price: 139.99,
    originalPrice: 189.99,
    image: '/images/products/sunglasses.png',
    rating: 4.5,
    reviews: 156,
    inStock: true,
    brand: 'StyleVision',
    description: 'Premium polarized sunglasses with UV protection and lightweight frame.',
    sku: 'SG-008',
    specifications: {
      'Lens Type': 'Polarized',
      'UV Protection': '100% UV400',
      'Frame Material': 'Titanium',
      'Weight': '28g',
    },
  },
]

// Extended product list for better variety
const extensionProducts: Product[] = Array.from({ length: 42 }, (_, i) => ({
  id: String(i + 9),
  name: `Product ${i + 9}`,
  category: categories[i % categories.length].name,
  price: Math.round((Math.random() * 400 + 10) * 100) / 100,
  originalPrice: Math.round((Math.random() * 400 + 150) * 100) / 100,
  image: `/images/products/product-${(i % 8) + 1}.jpg`,
  rating: Math.round((Math.random() * 2 + 3.5) * 10) / 10,
  reviews: Math.floor(Math.random() * 500 + 50),
  inStock: Math.random() > 0.2,
  brand: ['BrandA', 'BrandB', 'BrandC', 'BrandD', 'BrandE'][i % 5],
  description: `High-quality product with excellent features and durability.`,
  sku: `PROD-${String(i + 9).padStart(3, '0')}`,
  specifications: {
    'Material': 'Premium',
    'Warranty': '1-2 years',
    'Availability': 'In Stock',
  },
}))

export const allProducts = [...products, ...extensionProducts]

export const reviews: Review[] = [
  {
    id: '1',
    productId: '1',
    author: 'John Doe',
    rating: 5,
    title: 'Excellent quality',
    content: 'These headphones are amazing! Great sound quality and comfortable to wear.',
    date: '2024-01-15',
    helpful: 234,
  },
  {
    id: '2',
    productId: '1',
    author: 'Jane Smith',
    rating: 4,
    title: 'Good value for money',
    content: 'Very good headphones at a great price. Battery lasts a long time.',
    date: '2024-01-10',
    helpful: 156,
  },
  {
    id: '3',
    productId: '5',
    author: 'Mike Johnson',
    rating: 5,
    title: 'Perfect fitness tracker',
    content: 'Accurate tracking and long battery life. Highly recommended!',
    date: '2024-01-08',
    helpful: 189,
  },
]

export const orders: Order[] = [
  {
    id: '1',
    orderNumber: 'ORD-2024-001',
    date: '2024-01-20',
    status: 'delivered',
    items: [
      {
        id: '1',
        productId: '1',
        productName: 'Premium Wireless Headphones',
        quantity: 1,
        price: 89.99,
        image: '/images/products/headphones.jpg',
      },
    ],
    total: 89.99,
    shippingAddress: {
      id: '1',
      fullName: 'John Doe',
      phone: '+1-555-0123',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      isDefault: true,
    },
    trackingNumber: 'TRACK-123456789',
  },
  {
    id: '2',
    orderNumber: 'ORD-2024-002',
    date: '2024-01-18',
    status: 'shipped',
    items: [
      {
        id: '2',
        productId: '3',
        productName: 'Premium Coffee Maker',
        quantity: 1,
        price: 149.99,
        image: '/images/products/coffee-maker.jpg',
      },
      {
        id: '3',
        productId: '4',
        productName: 'Organic Cotton T-Shirt',
        quantity: 2,
        price: 29.99,
        image: '/images/products/tshirt.jpg',
      },
    ],
    total: 209.97,
    shippingAddress: {
      id: '1',
      fullName: 'John Doe',
      phone: '+1-555-0123',
      street: '123 Main Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10001',
      country: 'USA',
      isDefault: true,
    },
    trackingNumber: 'TRACK-987654321',
  },
]

export const wishlistItems: Product[] = [
  allProducts[0],
  allProducts[2],
  allProducts[5],
]

export const userAddresses: Address[] = [
  {
    id: '1',
    fullName: 'John Doe',
    phone: '+1-555-0123',
    street: '123 Main Street',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    country: 'USA',
    isDefault: true,
  },
  {
    id: '2',
    fullName: 'John Doe',
    phone: '+1-555-0456',
    street: '456 Oak Avenue',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    country: 'USA',
    isDefault: false,
  },
]

export const filterOptions = {
  brands: ['BrandA', 'BrandB', 'BrandC', 'BrandD', 'BrandE'],
  priceRanges: [
    { label: 'Under $50', min: 0, max: 50 },
    { label: '$50 - $100', min: 50, max: 100 },
    { label: '$100 - $200', min: 100, max: 200 },
    { label: '$200 - $500', min: 200, max: 500 },
    { label: 'Over $500', min: 500, max: Infinity },
  ],
  ratings: [
    { label: '4★ & up', min: 4 },
    { label: '3★ & up', min: 3 },
    { label: '2★ & up', min: 2 },
  ],
}

export const promoData = {
  banners: [
    {
      id: '1',
      title: 'Summer Sale',
      subtitle: 'Up to 50% off',
      image: '/images/banners/summer.jpg',
      link: '/products?category=Fashion',
    },
    {
      id: '2',
      title: 'Flash Deal',
      subtitle: 'Today only',
      image: '/images/banners/flash.jpg',
      link: '/products',
    },
  ],
  flashSaleEndsAt: new Date(Date.now() + 3600000).toISOString(),
}
