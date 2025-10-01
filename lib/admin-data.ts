import type { Phone } from "./dummy-data"

export interface Order {
  id: string
  userId: string
  userEmail: string
  userName: string
  items: Array<{
    phone: Phone
    quantity: number
    selectedColor: string
    price: number
  }>
  total: number
  status: "pending" | "processing" | "shipped" | "delivered" | "cancelled"
  shippingAddress: {
    fullName: string
    address: string
    city: string
    state: string
    zipCode: string
    country: string
  }
  paymentMethod: string
  createdAt: string
  updatedAt: string
}

export interface SalesStats {
  totalRevenue: number
  totalOrders: number
  totalProducts: number
  totalCustomers: number
  revenueGrowth: number
  ordersGrowth: number
  topSellingProducts: Array<{
    phone: Phone
    unitsSold: number
    revenue: number
  }>
  salesByMonth: Array<{
    month: string
    revenue: number
    orders: number
  }>
  ordersByStatus: Array<{
    status: string
    count: number
  }>
}

// Dummy orders data
export const dummyOrders: Order[] = [
  {
    id: "ORD-001",
    userId: "1",
    userEmail: "john@example.com",
    userName: "John Doe",
    items: [
      {
        phone: {
          id: "iphone-15-pro",
          name: "iPhone 15 Pro",
          brand: "Apple",
          price: 999,
          image: "/iphone-15-pro-in-titanium-finish.jpg",
        } as Phone,
        quantity: 1,
        selectedColor: "Natural Titanium",
        price: 999,
      },
    ],
    total: 1078.92,
    status: "delivered",
    shippingAddress: {
      fullName: "John Doe",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    paymentMethod: "Credit Card",
    createdAt: "2024-01-15",
    updatedAt: "2024-01-20",
  },
  {
    id: "ORD-002",
    userId: "2",
    userEmail: "jane@example.com",
    userName: "Jane Smith",
    items: [
      {
        phone: {
          id: "samsung-galaxy-s24",
          name: "Galaxy S24 Ultra",
          brand: "Samsung",
          price: 1199,
          image: "/samsung-galaxy-s24-ultra-in-titanium-gray.jpg",
        } as Phone,
        quantity: 1,
        selectedColor: "Titanium Gray",
        price: 1199,
      },
    ],
    total: 1294.92,
    status: "shipped",
    shippingAddress: {
      fullName: "Jane Smith",
      address: "456 Oak Ave",
      city: "Los Angeles",
      state: "CA",
      zipCode: "90210",
      country: "USA",
    },
    paymentMethod: "Credit Card",
    createdAt: "2024-01-18",
    updatedAt: "2024-01-22",
  },
  {
    id: "ORD-003",
    userId: "1",
    userEmail: "john@example.com",
    userName: "John Doe",
    items: [
      {
        phone: {
          id: "google-pixel-8-pro",
          name: "Pixel 8 Pro",
          brand: "Google",
          price: 899,
          image: "/google-pixel-8-pro-in-obsidian-black.jpg",
        } as Phone,
        quantity: 2,
        selectedColor: "Obsidian",
        price: 899,
      },
    ],
    total: 1942.84,
    status: "processing",
    shippingAddress: {
      fullName: "John Doe",
      address: "123 Main St",
      city: "New York",
      state: "NY",
      zipCode: "10001",
      country: "USA",
    },
    paymentMethod: "PayPal",
    createdAt: "2024-01-25",
    updatedAt: "2024-01-26",
  },
]

// Generate sales statistics from dummy data
export function generateSalesStats(): SalesStats {
  const totalRevenue = dummyOrders.reduce((sum, order) => sum + order.total, 0)
  const totalOrders = dummyOrders.length
  const totalProducts = 6 // From dummy-data.ts
  const totalCustomers = 2 // Unique users

  // Mock growth data
  const revenueGrowth = 12.5
  const ordersGrowth = 8.3

  // Top selling products (mock data)
  const topSellingProducts = [
    {
      phone: {
        id: "iphone-15-pro",
        name: "iPhone 15 Pro",
        brand: "Apple",
        price: 999,
        image: "/iphone-15-pro-in-titanium-finish.jpg",
      } as Phone,
      unitsSold: 45,
      revenue: 44955,
    },
    {
      phone: {
        id: "samsung-galaxy-s24",
        name: "Galaxy S24 Ultra",
        brand: "Samsung",
        price: 1199,
        image: "/samsung-galaxy-s24-ultra-in-titanium-gray.jpg",
      } as Phone,
      unitsSold: 32,
      revenue: 38368,
    },
    {
      phone: {
        id: "google-pixel-8-pro",
        name: "Pixel 8 Pro",
        brand: "Google",
        price: 899,
        image: "/google-pixel-8-pro-in-obsidian-black.jpg",
      } as Phone,
      unitsSold: 28,
      revenue: 25172,
    },
  ]

  // Sales by month (mock data)
  const salesByMonth = [
    { month: "Jan", revenue: 45000, orders: 42 },
    { month: "Feb", revenue: 52000, orders: 48 },
    { month: "Mar", revenue: 48000, orders: 45 },
    { month: "Apr", revenue: 61000, orders: 55 },
    { month: "May", revenue: 58000, orders: 52 },
    { month: "Jun", revenue: 67000, orders: 61 },
  ]

  // Orders by status
  const ordersByStatus = [
    { status: "pending", count: 5 },
    { status: "processing", count: 8 },
    { status: "shipped", count: 12 },
    { status: "delivered", count: 25 },
    { status: "cancelled", count: 2 },
  ]

  return {
    totalRevenue,
    totalOrders,
    totalProducts,
    totalCustomers,
    revenueGrowth,
    ordersGrowth,
    topSellingProducts,
    salesByMonth,
    ordersByStatus,
  }
}
