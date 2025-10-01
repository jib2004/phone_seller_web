"use client"

import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { useOrders } from "@/lib/order-context"
import { Users, Search, Mail, Calendar } from "lucide-react"
import { useState, useMemo } from "react"

export default function CustomersPage() {
  const { state } = useOrders()
  const [searchTerm, setSearchTerm] = useState("")

  // Extract unique customers from orders
  const customers = useMemo(() => {
    const customerMap = new Map()

    state.orders.forEach((order) => {
      if (!customerMap.has(order.userId)) {
        customerMap.set(order.userId, {
          id: order.userId,
          name: order.userName,
          email: order.userEmail,
          orders: [],
          totalSpent: 0,
          lastOrderDate: order.createdAt,
        })
      }

      const customer = customerMap.get(order.userId)
      customer.orders.push(order)
      customer.totalSpent += order.total

      // Update last order date if this order is more recent
      if (new Date(order.createdAt) > new Date(customer.lastOrderDate)) {
        customer.lastOrderDate = order.createdAt
      }
    })

    return Array.from(customerMap.values()).sort((a, b) => b.totalSpent - a.totalSpent)
  }, [state.orders])

  const filteredCustomers = customers.filter(
    (customer) =>
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getCustomerTier = (totalSpent: number) => {
    if (totalSpent >= 2000) return { label: "VIP", color: "bg-purple-100 text-purple-800" }
    if (totalSpent >= 1000) return { label: "Gold", color: "bg-yellow-100 text-yellow-800" }
    if (totalSpent >= 500) return { label: "Silver", color: "bg-gray-100 text-gray-800" }
    return { label: "Bronze", color: "bg-orange-100 text-orange-800" }
  }

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Customers</h1>
          <p className="text-gray-600 mt-2">Manage your customer relationships</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Customer Directory ({filteredCustomers.length})
            </CardTitle>
            <div className="relative mt-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
              <Input
                placeholder="Search customers by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCustomers.map((customer) => {
                const tier = getCustomerTier(customer.totalSpent)
                return (
                  <div key={customer.id} className="border rounded-lg p-6 bg-white shadow-sm">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                          <span className="text-blue-600 font-semibold text-lg">
                            {customer.name.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <h3 className="font-semibold text-gray-900">{customer.name}</h3>
                          <Badge className={tier.color}>{tier.label}</Badge>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Mail className="w-4 h-4" />
                        <span>{customer.email}</span>
                      </div>

                      <div className="flex items-center gap-2 text-sm text-gray-600">
                        <Calendar className="w-4 h-4" />
                        <span>Last order: {customer.lastOrderDate}</span>
                      </div>

                      <div className="pt-3 border-t">
                        <div className="flex justify-between items-center mb-2">
                          <span className="text-sm text-gray-600">Total Spent</span>
                          <span className="font-semibold text-lg">${customer.totalSpent.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm text-gray-600">Orders</span>
                          <span className="font-medium">{customer.orders.length}</span>
                        </div>
                      </div>

                      <div className="pt-3">
                        <p className="text-xs text-gray-500 mb-2">Recent Orders:</p>
                        <div className="space-y-1">
                          {customer.orders.slice(0, 2).map((order) => (
                            <div key={order.id} className="flex justify-between text-xs">
                              <span className="text-gray-600">{order.id}</span>
                              <span className="font-medium">${order.total.toFixed(2)}</span>
                            </div>
                          ))}
                          {customer.orders.length > 2 && (
                            <p className="text-xs text-gray-400">+{customer.orders.length - 2} more orders</p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            {filteredCustomers.length === 0 && (
              <div className="text-center py-8">
                <p className="text-gray-500">No customers found matching your search.</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
