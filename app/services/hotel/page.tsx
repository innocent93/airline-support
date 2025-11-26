"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"
import { Star, MapPin, Wifi, Coffee, Tv } from "lucide-react"

export default function HotelBooking() {
  const [filters, setFilters] = useState({
    checkIn: "",
    checkOut: "",
    guests: 1,
    budget: 500,
  })

  const hotels = [
    {
      id: 1,
      name: "SkyView Hotel",
      location: "Downtown LAX",
      price: 149,
      rating: 4.8,
      reviews: 2840,
      image: "/luxury-hotel-near-airport.jpg",
      amenities: ["WiFi", "Breakfast", "TV", "Parking"],
      distance: "2.5 km from airport",
    },
    {
      id: 2,
      name: "Airport Plaza Hotel",
      location: "Airport Terminal",
      price: 89,
      rating: 4.5,
      reviews: 1950,
      image: "/comfortable-hotel-terminal.jpg",
      amenities: ["WiFi", "TV", "Parking"],
      distance: "0.5 km from airport",
    },
    {
      id: 3,
      name: "Comfort Inn Express",
      location: "Near Airport",
      price: 119,
      rating: 4.6,
      reviews: 3120,
      image: "/budget-hotel-near-airport.jpg",
      amenities: ["WiFi", "Breakfast", "Parking"],
      distance: "1.8 km from airport",
    },
    {
      id: 4,
      name: "Premium Suite Hotel",
      location: "Business District",
      price: 249,
      rating: 4.9,
      reviews: 1240,
      image: "/premium-suite-hotel.jpg",
      amenities: ["WiFi", "Breakfast", "TV", "Gym", "Restaurant"],
      distance: "5 km from airport",
    },
  ]

  const getAmenityIcon = (amenity: string) => {
    switch (amenity) {
      case "WiFi":
        return <Wifi className="h-4 w-4" />
      case "Breakfast":
        return <Coffee className="h-4 w-4" />
      case "TV":
        return <Tv className="h-4 w-4" />
      default:
        return null
    }
  }

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <h1 className="text-4xl font-bold text-foreground mb-8">Hotel Booking</h1>

          {/* Search Filters */}
          <Card className="mb-8 border-border">
            <CardContent className="pt-6">
              <div className="grid md:grid-cols-5 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Check-in</label>
                  <Input
                    type="date"
                    value={filters.checkIn}
                    onChange={(e) => setFilters({ ...filters, checkIn: e.target.value })}
                    className="bg-input border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Check-out</label>
                  <Input
                    type="date"
                    value={filters.checkOut}
                    onChange={(e) => setFilters({ ...filters, checkOut: e.target.value })}
                    className="bg-input border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Guests</label>
                  <Input
                    type="number"
                    min="1"
                    max="8"
                    value={filters.guests}
                    onChange={(e) => setFilters({ ...filters, guests: Number.parseInt(e.target.value) })}
                    className="bg-input border-border"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">Max Budget</label>
                  <Input
                    type="number"
                    value={filters.budget}
                    onChange={(e) => setFilters({ ...filters, budget: Number.parseInt(e.target.value) })}
                    className="bg-input border-border"
                  />
                </div>
                <div className="flex items-end">
                  <Button className="w-full bg-primary hover:bg-primary/90">Search</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Hotels List */}
          <div className="grid md:grid-cols-2 gap-6">
            {hotels
              .filter((h) => h.price <= filters.budget)
              .map((hotel) => (
                <Card key={hotel.id} className="border-border overflow-hidden hover:shadow-lg transition">
                  <div className="h-48 bg-muted overflow-hidden">
                    <img
                      src={hotel.image || "/placeholder.svg"}
                      alt={hotel.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardContent className="pt-6">
                    <div className="mb-3">
                      <h3 className="text-xl font-bold text-foreground">{hotel.name}</h3>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mt-1">
                        <MapPin className="h-4 w-4" />
                        {hotel.location}
                      </div>
                      <p className="text-xs text-muted-foreground mt-1">{hotel.distance}</p>
                    </div>

                    <div className="flex items-center gap-2 mb-4">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < Math.floor(hotel.rating) ? "fill-amber-400 text-amber-400" : "text-muted"}`}
                          />
                        ))}
                      </div>
                      <span className="font-semibold text-foreground">{hotel.rating}</span>
                      <span className="text-xs text-muted-foreground">({hotel.reviews} reviews)</span>
                    </div>

                    <div className="flex gap-2 mb-4 flex-wrap">
                      {hotel.amenities.map((amenity, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-primary/10 text-primary text-xs rounded-full"
                        >
                          {getAmenityIcon(amenity)}
                          {amenity}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">per night</p>
                        <p className="text-3xl font-bold text-primary">${hotel.price}</p>
                      </div>
                      <Button className="bg-primary hover:bg-primary/90">Book Now</Button>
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
