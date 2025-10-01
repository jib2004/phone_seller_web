"use client"

import { AdminSidebar } from "@/components/admin-sidebar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Switch } from "@/components/ui/switch"
import { Store, Bell, Shield } from "lucide-react"
import { useEffect, useState } from "react"
import axios from "axios"
import { AdminData } from "@/types/index.types"


export default function SettingsPage() {
  

  const [adminData, setAdminData] = useState<AdminData| null>(null);
  const adminId = localStorage.getItem("admin_id") || "null";
  
  const [settings, setSettings] = useState({
    storeName: "PhoneStore",
    storeDescription: "Your trusted phone retailer",
    contactEmail: "admin@phonestore.com",
    supportPhone: "+1 (555) 123-4567",
    address: "123 Tech Street, Digital City, DC 12345",
    
  })

  const handleSave = () => {
    // In a real app, this would save to a backend
    alert("Settings saved successfully!")
  }

  useEffect(()=>{
    const fetchUserData = async () => {
      try {
        const response = await axios.get(`/api/auth/userInfo/${adminId}`);
        if (response.status === 200) {
          setAdminData( response.data.data);
          // You can set user data to state here if needed
        } else {
          console.error("Failed to fetch user data");
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
      }
    }

    fetchUserData();
  },[])

  return (
    <div className="flex min-h-screen bg-gray-50">
      <AdminSidebar />

      <div className="flex-1 p-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">Settings</h1>
          <p className="text-gray-600 mt-2">Manage your store configuration</p>
        </div>

        <div className="space-y-6">
          {/* Store Information */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Store className="w-5 h-5" />
                Store Information
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="storeName">Store Name</Label>
                  <Input
                    id="storeName"
                    value={settings.storeName}
                    onChange={(e) => setSettings({ ...settings, storeName: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="contactEmail">Contact Email</Label>
                  <Input
                    id="contactEmail"
                    type="email"
                    value={settings.contactEmail}
                    onChange={(e) => setSettings({ ...settings, contactEmail: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="storeDescription">Store Description</Label>
                <Textarea
                  id="storeDescription"
                  value={settings.storeDescription}
                  onChange={(e) => setSettings({ ...settings, storeDescription: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="supportPhone">Support Phone</Label>
                  <Input
                    id="supportPhone"
                    value={settings.supportPhone}
                    onChange={(e) => setSettings({ ...settings, supportPhone: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="address">Address</Label>
                  <Input
                    id="address"
                    value={settings.address}
                    onChange={(e) => setSettings({ ...settings, address: e.target.value })}
                  />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Notifications */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell className="w-5 h-5" />
                Notification Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="emailNotifications">Email Notifications</Label>
                  <p className="text-sm text-gray-600">Receive email updates about your store</p>
                </div>
                <Switch
                  id="emailNotifications"
                  checked={adminData?.preferences?.email_notifications}
                  // onCheckedChange={(checked) => setSettings({ ...settings, emailNotifications: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="orderNotifications">Order Notifications</Label>
                  <p className="text-sm text-gray-600">Get notified when new orders are placed</p>
                </div>
                <Switch
                  id="orderNotifications"
                  checked={adminData?.preferences?.order_notifications}
                  // onCheckedChange={(checked) => setSettings({ ...settings, orderNotifications: checked })}
                />
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="lowStockAlerts">Low Stock Alerts</Label>
                  <p className="text-sm text-gray-600">Alert when products are running low</p>
                </div>
                <Switch
                  id="lowStockAlerts"
                  checked={adminData?.preferences?.low_stock_alerts}
                  // onCheckedChange={(checked) => setSettings({ ...settings, lowStockAlerts: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Admin Account */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Admin Account
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-lg">
                    {adminData?.fullname.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="font-medium">{adminData?.fullname}</p>
                  <p className="text-sm text-gray-600">{adminData?.email}</p>
                  {adminData?.role === "ADMIN" && <p className="text-xs text-gray-500">Administrator</p>}
                  
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <Label htmlFor="maintenanceMode">Maintenance Mode</Label>
                  <p className="text-sm text-gray-600">Temporarily disable the store for maintenance</p>
                </div>
                <Switch
                  id="maintenanceMode"
                  checked={adminData?.preferences?.maintenance_mode }
                  // onCheckedChange={(checked) => setSettings({ ...settings, maintenanceMode: checked })}
                />
              </div>
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-end">
            <Button onClick={handleSave} className="px-8">
              Save Settings
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
