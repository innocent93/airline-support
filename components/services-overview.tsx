"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Hotel, MapPin, FileText, Plane, CheckCircle } from "lucide-react"

export function ServicesOverview() {
  const services = [
    {
      id: 1,
      type: "Fast-Track Check-in",
      icon: Plane,
      status: "available",
      price: "$49.99",
      description: "Skip airport queues with priority check-in",
    },
    {
      id: 2,
      type: "Hotel Booking",
      icon: Hotel,
      status: "available",
      price: "From $89",
      description: "Reserve hotels near the airport",
    },
    {
      id: 3,
      type: "Transportation",
      icon: MapPin,
      status: "available",
      price: "$35-75",
      description: "Airport pickup and drop-off services",
    },
    {
      id: 4,
      type: "Visa Assistance",
      icon: FileText,
      status: "available",
      price: "$99",
      description: "Expert visa documentation support",
    },
  ]

  return (
    <div className="space-y-4">
      <Card className="border-border">
        <CardHeader>
          <CardTitle>Available Travel Services</CardTitle>
          <CardDescription>Add services to enhance your travel experience</CardDescription>
        </CardHeader>
      </Card>

      <div className="grid md:grid-cols-2 gap-4">
        {services.map((service) => {
          const Icon = service.icon
          return (
            <Card key={service.id} className="border-border hover:shadow-lg transition">
              <CardContent className="pt-6">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary/10 rounded-lg">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{service.type}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{service.description}</p>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-bold text-primary">{service.price}</span>
                      <Button size="sm" className="bg-primary hover:bg-primary/90">
                        Book Now
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          )
        })}
      </div>

      <Card className="border-accent/50 bg-accent/5">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3 mb-3">
            <CheckCircle className="h-5 w-5 text-accent" />
            <h4 className="font-semibold text-foreground">VIP Package</h4>
          </div>
          <p className="text-sm text-muted-foreground mb-4">
            Get all services bundled at a special rate. Fast-track, luggage assistance, hotel, and transportation
            included.
          </p>
          <Button className="bg-accent hover:bg-accent/90 w-full">Explore VIP Package - $199</Button>
        </CardContent>
      </Card>
    </div>
  )
}
