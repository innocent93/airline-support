"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

interface Booking {
  id: string
  flightNumber: string
  date: string
  airport: string
  status: string
  passengers: number
}

export default function Bookings() {
  const router = useRouter()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    const token = localStorage.getItem("authToken")
    const userData = localStorage.getItem("user")

    if (!token || !userData) {
      router.push("/login")
      return
    }

    setUser(JSON.parse(userData))

    // Sample booking data
    const sampleBookings: Booking[] = [
      {
        id: "BK001",
        flightNumber: "BA789",
        date: "2024-02-15",
        airport: "Lagos Murtala Muhammed",
        status: "Confirmed",
        passengers: 2,
      },
      {
        id: "BK002",
        flightNumber: "EK412",
        date: "2024-01-28",
        airport: "Abuja Nnamdi Azikiwe",
        status: "Completed",
        passengers: 1,
      },
    ]

    setBookings(sampleBookings)
    setIsLoading(false)
  }, [router])

  return (
    <main>
      <Navigation />
      <section className="min-h-screen bg-muted/50 py-12">
        <div className="max-w-6xl mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">My Bookings</h1>
            <p className="text-muted-foreground">Manage and view all your flight bookings</p>
          </div>

          {isLoading ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Loading your bookings...</p>
            </div>
          ) : bookings.length > 0 ? (
            <div className="grid gap-4">
              {bookings.map((booking) => (
                <Card key={booking.id} className="border-border">
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle>Flight {booking.flightNumber}</CardTitle>
                        <CardDescription>{booking.airport}</CardDescription>
                      </div>
                      <span
                        className={`px-3 py-1 rounded-full text-sm font-medium ${
                          booking.status === "Confirmed" ? "bg-green-100 text-green-700" : "bg-blue-100 text-blue-700"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div>
                        <p className="text-sm text-muted-foreground">Date</p>
                        <p className="font-medium text-foreground">{booking.date}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Passengers</p>
                        <p className="font-medium text-foreground">{booking.passengers}</p>
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Booking ID</p>
                        <p className="font-medium text-foreground">{booking.id}</p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Link href={`/boarding-pass?bookingId=${booking.id}`}>
                        <Button className="bg-primary hover:bg-primary/90">View Boarding Pass</Button>
                      </Link>
                      <Button variant="outline">Manage Booking</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : (
            <div className="bg-card border border-border rounded-lg p-12 text-center">
              <p className="text-muted-foreground mb-4">You don't have any bookings yet</p>
              <Link href="/services">
                <Button className="bg-primary hover:bg-primary/90">Browse Services</Button>
              </Link>
            </div>
          )}
        </div>
      </section>
    </main>
  )
}
