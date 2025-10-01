"use client"

import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { generateSalesStats } from "@/lib/admin-data"
import { useProducts } from "@/lib/product-context"
import { Package, ShoppingCart, DollarSign, Users } from "lucide-react"

export default function AdminDashboard() {
  const { state } = useProducts()
  const stats = generateSalesStats()

  const dashboardStats = [
    {
      title: "Total Revenue",
      value: `$${stats.totalRevenue.toLocaleString()}`,
      icon: DollarSign,
      change: `+${stats.revenueGrowth}%`,
      changeType: "positive" as const,
    },
    {
      title: "Total Orders",
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
      change: `+${stats.ordersGrowth}%`,
      changeType: "positive" as const,
    },
    {
      title: "Products",
      value: state.products.length.toString(),
      icon: Package,
      change: "Active",
      changeType: "neutral" as const,
    },
    {
      title: "Customers",
      value: stats.totalCustomers.toString(),
      icon: Users,
      change: "Registered",
      changeType: "neutral" as const,
    },
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">Welcome to your admin dashboard</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {dashboardStats.map((stat) => (
            <Card key={stat.title}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
                <stat.icon className="h-4 w-4 text-gray-400" />
              </CardHeader>
              <CardContent>
                <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                <p
                  className={`text-xs mt-1 ${
                    stat.changeType === "positive"
                      ? "text-green-600"
                      : stat.changeType === "negative"
                        ? "text-red-600"
                        : "text-gray-500"
                  }`}
                >
                  {stat.change}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.ordersByStatus.slice(0, 3).map((status) => (
                  <div key={status.status} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div
                        className={`w-2 h-2 rounded-full ${
                          status.status === "delivered"
                            ? "bg-green-500"
                            : status.status === "shipped"
                              ? "bg-blue-500"
                              : status.status === "processing"
                                ? "bg-yellow-500"
                                : "bg-gray-500"
                        }`}
                      />
                      <span className="text-sm font-medium capitalize">{status.status}</span>
                    </div>
                    <span className="text-sm text-gray-600">{status.count} orders</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Top Products</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {stats.topSellingProducts.slice(0, 3).map((product) => (
                  <div key={product.phone.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <img
                        src={product.phone.image || "/placeholder.svg"}
                        alt={product.phone.name}
                        className="w-10 h-10 rounded-md object-cover"
                      />
                      <div>
                        <p className="text-sm font-medium">{product.phone.name}</p>
                        <p className="text-xs text-gray-500">{product.unitsSold} sold</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium">${product.revenue.toLocaleString()}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
