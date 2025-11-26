"use client"

import { useState } from "react"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { CheckInFlow } from "@/components/check-in-flow"
import { BookingsList } from "@/components/bookings-list"
import { ServicesOverview } from "@/components/services-overview"
import { LogOut, Menu, X } from "lucide-react"
import { useState as useStateHook } from "react"

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useStateHook(false)
  const [activeTab, setActiveTab] = useState("overview")

  // Mock user data
  const user = {
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234 567 8900",
  }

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
              <h2 className="font-bold text-lg text-foreground">Dashboard</h2>
              <button onClick={() => setSidebarOpen(false)} className="md:hidden">
                <X size={20} />
              </button>
            </div>

            {/* User Profile Card */}
            <Card className="mb-6 border-border">
              <CardContent className="pt-6">
                <div className="text-center mb-4">
                  <div className="w-12 h-12 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto mb-2 font-bold text-lg">
                    JD
                  </div>
                  <h3 className="font-semibold text-foreground">{user.name}</h3>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                </div>
              </CardContent>
            </Card>

            {/* Navigation Links */}
            <nav className="space-y-2">
              <button
                onClick={() => {
                  setActiveTab("overview")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Overview
              </button>
              <button
                onClick={() => {
                  setActiveTab("check-in")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Online Check-in
              </button>
              <button
                onClick={() => {
                  setActiveTab("bookings")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                My Bookings
              </button>
              <button
                onClick={() => {
                  setActiveTab("services")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Travel Services
              </button>
              <button
                onClick={() => {
                  setActiveTab("profile")
                  setSidebarOpen(false)
                }}
                className="w-full text-left px-4 py-2 rounded-lg hover:bg-muted text-foreground transition"
              >
                Profile
              </button>
            </nav>

            {/* Logout Button */}
            <Button
              variant="outline"
              className="w-full mt-8 border-border text-destructive hover:bg-destructive/10 bg-transparent"
            >
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-1 overflow-auto">
          {/* Mobile Menu Button */}
          <div className="md:hidden sticky top-20 left-0 right-0 bg-card border-b border-border p-4 z-30">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="flex items-center gap-2 text-foreground">
              <Menu size={20} />
              Menu
            </button>
          </div>

          {/* Content Area */}
          <div className="p-4 md:p-8">
            <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
              <TabsList className="grid w-full grid-cols-4 md:w-auto">
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="check-in">Check-in</TabsTrigger>
                <TabsTrigger value="bookings">Bookings</TabsTrigger>
                <TabsTrigger value="services">Services</TabsTrigger>
              </TabsList>

              {/* Overview Tab */}
              <TabsContent value="overview" className="mt-6 space-y-6">
                <div className="grid md:grid-cols-3 gap-4">
                  <Card className="border-border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Active Bookings</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-primary">2</div>
                      <p className="text-xs text-muted-foreground mt-1">Upcoming flights</p>
                    </CardContent>
                  </Card>
                  <Card className="border-border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Check-ins</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-accent">1</div>
                      <p className="text-xs text-muted-foreground mt-1">Completed this month</p>
                    </CardContent>
                  </Card>
                  <Card className="border-border">
                    <CardHeader className="pb-3">
                      <CardTitle className="text-sm font-medium text-muted-foreground">Support Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-3xl font-bold text-primary">0</div>
                      <p className="text-xs text-muted-foreground mt-1">No open issues</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Upcoming Flights</CardTitle>
                    <CardDescription>Your next scheduled flights</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 border border-border rounded-lg">
                        <div>
                          <h4 className="font-semibold text-foreground">LAX → JFK</h4>
                          <p className="text-sm text-muted-foreground">December 28, 2025 • 10:30 AM</p>
                        </div>
                        <Link href="/dashboard?tab=check-in">
                          <Button size="sm" className="bg-primary hover:bg-primary/90">
                            Check-in
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Check-in Tab */}
              <TabsContent value="check-in" className="mt-6">
                <CheckInFlow />
              </TabsContent>

              {/* Bookings Tab */}
              <TabsContent value="bookings" className="mt-6">
                <BookingsList />
              </TabsContent>

              {/* Services Tab */}
              <TabsContent value="services" className="mt-6">
                <ServicesOverview />
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </main>
  )
}
