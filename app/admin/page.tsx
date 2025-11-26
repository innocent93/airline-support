"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Navigation } from "@/components/navigation"
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts"
import { Users, Plane, TrendingUp, CheckCircle, Menu, X, LogOut } from "lucide-react"
import { useState as useStateHook } from "react"

export default function AdminDashboard() {
  const [sidebarOpen, setSidebarOpen] = useStateHook(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Mock data
  const stats = [
    { label: "Total Users", value: "2,450", trend: "+12%", icon: Users },
    { label: "Active Bookings", value: "389", trend: "+23%", icon: Plane },
    { label: "Check-ins Today", value: "156", trend: "+8%", icon: CheckCircle },
    { label: "Revenue Today", value: "$4,850", trend: "+15%", icon: TrendingUp },
  ]

  const checkInData = [
    { time: "06:00", count: 12 },
    { time: "09:00", count: 45 },
    { time: "12:00", count: 78 },
    { time: "15:00", count: 92 },
    { time: "18:00", count: 67 },
    { time: "21:00", count: 34 },
  ]

  const serviceBookings = [
    { service: "Fast-Track", bookings: 156, revenue: 7644 },
    { service: "Luggage Assistance", bookings: 89, revenue: 3561 },
    { service: "Hotel Booking", bookings: 45, revenue: 4050 },
    { service: "Transportation", bookings: 78, revenue: 3120 },
    { service: "Visa Assistance", bookings: 32, revenue: 3168 },
  ]

  const recentActivities = [
    { id: 1, user: "John Doe", action: "Completed Check-in", time: "5 minutes ago", status: "success" },
    { id: 2, user: "Jane Smith", action: "Booked Fast-Track", time: "15 minutes ago", status: "success" },
    { id: 3, user: "Mike Johnson", action: "Requested Assistance", time: "32 minutes ago", status: "pending" },
    { id: 4, user: "Sarah Wilson", action: "Purchased Hotel Package", time: "1 hour ago", status: "success" },
    { id: 5, user: "Tom Brown", action: "Visa Assistance Started", time: "2 hours ago", status: "pending" },
  ]

  const topUsers = [
    { name: "Alice Johnson", bookings: 12, spent: "$1,890" },
    { name: "Bob Smith", bookings: 8, spent: "$1,240" },
    { name: "Carol Davis", bookings: 7, spent: "$980" },
    { name: "David Lee", bookings: 6, spent: "$870" },
    { name: "Emma Wilson", bookings: 5, spent: "$750" },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="flex h-screen">
        {/* Sidebar */}
        <aside
          className={`fixed md:relative w-64 bg-card border-r border-border h-screen overflow-y-auto transition-transform md:translate-x-0 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} z-40`}
        >
          <div className="p-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-bold text-lg text-foreground">Admin</h2>
              <button onClick={() => setSidebarOpen(false)} className="md:hidden">
                <X size={20} />
              </button>
            </div>

            {/* Admin Profile */}
            <Card className="mb-6 border-border">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 font-bold">
                    AD
                  </div>
                  <h3 className="font-semibold text-foreground">Admin User</h3>
                  <p className="text-xs text-muted-foreground">Administrator</p>
                </div>
              </CardContent>
            </Card>

            {/* Navigation */}
            <nav className="space-y-2 mb-8">
              <button
                onClick={() => {
                  setActiveTab("overview")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Dashboard
              </button>
              <button
                onClick={() => {
                  setActiveTab("users")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Users
              </button>
              <button
                onClick={() => {
                  setActiveTab("bookings")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Bookings
              </button>
              <button
                onClick={() => {
                  setActiveTab("services")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Services
              </button>
              <button
                onClick={() => {
                  setActiveTab("support")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Support
              </button>
              <button
                onClick={() => {
                  setActiveTab("settings")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Settings
              </button>
            </nav>

            <Button
              variant="outline"
              className="w-full border-border text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Mobile Menu */}
          <div className="md:hidden sticky top-20 left-0 right-0 bg-card border-b border-border p-4 z-30">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex items-center gap-2 text-foreground">
              <Menu size={20} />
              Menu
            </button>
          </div>

          {/* Content Area */}
          <div className="p-4 md:p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-3 md:grid-cols-6 mb-8">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="users">Users</TabsTrigger>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
                <TabsTrigger value="support">Support</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="space-y-6">
                {/* Stats Cards */}
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {stats.map((stat, index) => {
                    const Icon = stat.icon
                    return (
                      <Card key={index} className="border-border">
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between mb-2">
                            <Icon className="h-8 w-8 text-primary" />
                            <span className="text-sm font-semibold text-accent">{stat.trend}</span>
                          </div>
                          <div className="text-3xl font-bold text-foreground mb-1">{stat.value}</div>
                          <p className="text-sm text-muted-foreground">{stat.label}</p>
                        </CardContent>
                      </Card>
                    )
                  })}
                </div>

                {/* Charts */}
                <div className="grid lg:grid-cols-2 gap-6">
                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Check-ins by Hour</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <LineChart data={checkInData}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="time" />
                          <YAxis />
                          <Tooltip />
                          <Line type="monotone" dataKey="count" stroke="#0066cc" />
                        </LineChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>

                  <Card className="border-border">
                    <CardHeader>
                      <CardTitle>Service Bookings</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={serviceBookings}>
                          <CartesianGrid strokeDasharray="3 3" />
                          <XAxis dataKey="service" />
                          <YAxis />
                          <Tooltip />
                          <Bar dataKey="bookings" fill="#0066cc" />
                        </BarChart>
                      </ResponsiveContainer>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                    <CardDescription>Latest user actions and events</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {recentActivities.map((activity) => (
                        <div
                          key={activity.id}
                          className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/50 transition"
                        >
                          <div>
                            <p className="font-semibold text-foreground">{activity.user}</p>
                            <p className="text-sm text-muted-foreground">{activity.action}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-xs text-muted-foreground">{activity.time}</p>
                            <div
                              className={`text-xs font-semibold mt-1 ${activity.status === "success" ? "text-accent" : "text-amber-600"}`}
                            >
                              {activity.status === "success" ? "Completed" : "Pending"}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Users Tab */}
              <TabsContent value="users" className="space-y-6">
                <Card className="border-border">
                  <CardHeader className="flex items-center justify-between">
                    <div>
                      <CardTitle>User Management</CardTitle>
                      <CardDescription>Manage and monitor user accounts</CardDescription>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">Add User</Button>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {topUsers.map((user, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between p-4 border border-border rounded-lg"
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold">
                              {user.name.charAt(0)}
                            </div>
                            <div>
                              <p className="font-semibold text-foreground">{user.name}</p>
                              <p className="text-sm text-muted-foreground">{user.bookings} bookings</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-semibold text-foreground">{user.spent}</p>
                            <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                              View
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Bookings Tab */}
              <TabsContent value="bookings" className="space-y-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>All Bookings</CardTitle>
                    <CardDescription>Monitor all user bookings and transactions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="grid gap-3 text-sm">
                        {[
                          {
                            id: "BK-001",
                            user: "John Doe",
                            service: "Fast-Track",
                            amount: "$49.99",
                            status: "completed",
                          },
                          {
                            id: "BK-002",
                            user: "Jane Smith",
                            service: "Hotel Booking",
                            amount: "$245.00",
                            status: "completed",
                          },
                          {
                            id: "BK-003",
                            user: "Mike Johnson",
                            service: "Transportation",
                            amount: "$65.00",
                            status: "pending",
                          },
                          {
                            id: "BK-004",
                            user: "Sarah Wilson",
                            service: "Luggage Assist",
                            amount: "$39.99",
                            status: "completed",
                          },
                          {
                            id: "BK-005",
                            user: "Tom Brown",
                            service: "Visa Assistance",
                            amount: "$99.00",
                            status: "pending",
                          },
                        ].map((booking) => (
                          <div
                            key={booking.id}
                            className="flex items-center justify-between p-3 border border-border rounded-lg"
                          >
                            <div>
                              <p className="font-semibold text-foreground">{booking.id}</p>
                              <p className="text-xs text-muted-foreground">
                                {booking.user} - {booking.service}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="font-semibold text-foreground">{booking.amount}</p>
                              <span
                                className={`text-xs ${booking.status === "completed" ? "text-accent" : "text-amber-600"}`}
                              >
                                {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="space-y-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Service Management</CardTitle>
                    <CardDescription>Configure and manage available services</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {serviceBookings.map((service, index) => (
                        <div key={index} className="p-4 border border-border rounded-lg">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold text-foreground">{service.service}</h4>
                            <Button size="sm" variant="outline">
                              Edit
                            </Button>
                          </div>
                          <div className="grid grid-cols-2 gap-4 text-sm">
                            <div>
                              <p className="text-muted-foreground">Bookings</p>
                              <p className="text-lg font-bold text-foreground">{service.bookings}</p>
                            </div>
                            <div>
                              <p className="text-muted-foreground">Revenue</p>
                              <p className="text-lg font-bold text-primary">${service.revenue}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Support Tab */}
              <TabsContent value="support" className="space-y-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Support Requests</CardTitle>
                    <CardDescription>Manage customer support tickets</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="p-4 border border-border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground">Flight Booking Issue</h4>
                            <p className="text-sm text-muted-foreground">User cannot complete booking</p>
                            <p className="text-xs text-muted-foreground mt-2">John Doe - 2 hours ago</p>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Respond
                          </Button>
                        </div>
                      </div>
                      <div className="p-4 border border-border rounded-lg">
                        <div className="flex items-start justify-between">
                          <div>
                            <h4 className="font-semibold text-foreground">Refund Request</h4>
                            <p className="text-sm text-muted-foreground">Customer wants to cancel service</p>
                            <p className="text-xs text-muted-foreground mt-2">Jane Smith - 4 hours ago</p>
                          </div>
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Respond
                          </Button>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Settings Tab */}
              <TabsContent value="settings" className="space-y-6">
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>System Settings</CardTitle>
                    <CardDescription>Configure system-wide settings</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="p-4 border border-border rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Maintenance Mode</h4>
                      <p className="text-sm text-muted-foreground mb-3">Enable or disable the platform</p>
                      <Button variant="outline" className="border-border bg-transparent">
                        Enable Maintenance
                      </Button>
                    </div>
                    <div className="p-4 border border-border rounded-lg">
                      <h4 className="font-semibold text-foreground mb-2">Service Pricing</h4>
                      <p className="text-sm text-muted-foreground mb-3">Update service prices</p>
                      <Button variant="outline" className="border-border bg-transparent">
                        Configure Prices
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  )
}
