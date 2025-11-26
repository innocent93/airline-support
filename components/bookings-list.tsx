"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Plane, Calendar } from "lucide-react"

export function BookingsList() {
  const bookings = [
    {
      id: "BK-001",
      flightNumber: "SA-450",
      from: "Los Angeles (LAX)",
      to: "New York (JFK)",
      date: "December 28, 2025",
      time: "10:30 AM",
      airline: "SkyAir",
      status: "confirmed",
      passengers: 1,
    },
    {
      id: "BK-002",
      flightNumber: "SA-780",
      from: "Los Angeles (LAX)",
      to: "Miami (MIA)",
      date: "January 15, 2026",
      time: "2:15 PM",
      airline: "SkyAir",
      status: "confirmed",
      passengers: 2,
    },
    {
      id: "BK-003",
      flightNumber: "SA-320",
      from: "New York (JFK)",
      to: "Los Angeles (LAX)",
      date: "January 20, 2026",
      time: "5:45 PM",
      airline: "SkyAir",
      status: "pending",
      passengers: 1,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "confirmed":
        return "bg-primary/20 text-primary"
      case "checked-in":
        return "bg-accent/20 text-accent"
      case "pending":
        return "bg-amber-500/20 text-amber-700"
      default:
        return "bg-muted text-muted-foreground"
    }
  }

  return (
    <div className="space-y-4">
      {bookings.map((booking) => (
        <Card key={booking.id} className="border-border hover:shadow-lg transition">
          <CardContent className="pt-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              {/* Left: Flight Info */}
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <Badge variant="outline" className="border-border">
                    {booking.flightNumber}
                  </Badge>
                  <Badge className={getStatusColor(booking.status)}>
                    {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                  </Badge>
                </div>

                <h3 className="font-semibold text-foreground mb-2">
                  {booking.from} → {booking.to}
                </h3>

                <div className="grid grid-cols-2 gap-2 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    {booking.date}
                  </div>
                  <div className="flex items-center gap-2">
                    <Plane className="h-4 w-4" />
                    {booking.time}
                  </div>
                </div>

                <p className="text-xs text-muted-foreground mt-2">
                  {booking.passengers} passenger{booking.passengers > 1 ? "s" : ""}
                </p>
              </div>

              {/* Right: Actions */}
              <div className="flex flex-col gap-2">
                <Button className="bg-primary hover:bg-primary/90 text-sm">View Details</Button>
                {booking.status === "confirmed" && (
                  <Button variant="outline" className="border-border text-sm bg-transparent">
                    Check-in
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
