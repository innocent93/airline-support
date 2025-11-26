"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Users, Clock } from "lucide-react"

export default function TransportationService() {
  const [tripType, setTripType] = useState("pickup")
  const [location, setLocation] = useState("")

  const vehicles = [
    {
      id: 1,
      type: "Economy Car",
      capacity: 3,
      price: 35,
      image: "/economy-car-rental.jpg",
      features: ["Air conditioning", "WiFi", "Phone charger"],
    },
    {
      id: 2,
      type: "Comfort Car",
      capacity: 4,
      price: 55,
      image: "/comfort-sedan.png",
      features: ["Premium comfort", "WiFi", "Phone charger", "Premium audio"],
    },
    {
      id: 3,
      type: "SUV",
      capacity: 6,
      price: 75,
      image: "/suv-vehicle-rental.jpg",
      features: ["Extra space", "WiFi", "Entertainment", "Phone charger"],
    },
    {
      id: 4,
      type: "Premium SUV",
      capacity: 6,
      price: 120,
      image: "/luxury-suv-rental.jpg",
      features: ["Luxury experience", "WiFi", "Premium audio", "Climate control"],
    },
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <h1 className="text-4xl font-bold text-foreground mb-8">Airport Transportation</h1>

          {/* Trip Type Selection */}
          <Card className="mb-8 border-border">
            <CardContent className="pt-6">
              <div className="flex gap-4 mb-6">
                <button
                  onClick={() => setTripType("pickup")}
                  className={`flex-1 p-3 rounded-lg border-2 transition font-semibold ${
                    tripType === "pickup"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  Pickup from Airport
                </button>
                <button
                  onClick={() => setTripType("dropoff")}
                  className={`flex-1 p-3 rounded-lg border-2 transition font-semibold ${
                    tripType === "dropoff"
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-foreground hover:bg-muted"
                  }`}
                >
                  Drop-off to Airport
                </button>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Travel Date</label>
                  <Input type="date" className="bg-input border-border" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Travel Time</label>
                  <Input type="time" className="bg-input border-border" />
                </div>
                <div className="flex items-end">
                  <Button className="w-full bg-primary hover:bg-primary/90">Get Vehicles</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vehicle Options */}
          <div className="grid md:grid-cols-2 gap-6">
            {vehicles.map((vehicle) => (
              <Card key={vehicle.id} className="border-border overflow-hidden hover:shadow-lg transition">
                <div className="h-40 bg-muted overflow-hidden">
                  <img
                    src={vehicle.image || "/placeholder.svg"}
                    alt={vehicle.type}
                    className="w-full h-full object-cover"
                  />
                </div>
                <CardContent className="pt-6">
                  <h3 className="text-xl font-bold text-foreground mb-3">{vehicle.type}</h3>

                  <div className="space-y-2 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      Up to {vehicle.capacity} passengers
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      5-10 minutes wait time
                    </div>
                  </div>

                  <div className="mb-4 space-y-2">
                    <h4 className="text-sm font-semibold text-foreground">Features:</h4>
                    <ul className="space-y-1">
                      {vehicle.features.map((feature, idx) => (
                        <li key={idx} className="text-xs text-muted-foreground flex items-center gap-2">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-border">
                    <div>
                      <p className="text-sm text-muted-foreground">Estimated fare</p>
                      <p className="text-3xl font-bold text-primary">${vehicle.price}</p>
                    </div>
                    <Button className="bg-primary hover:bg-primary/90">Select</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
