"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Hotel, MapPin, FileText, Plane, Clock, Users } from "lucide-react"

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-foreground mb-4">Travel Services</h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Complete your airport experience with our comprehensive suite of travel services
            </p>
          </div>

          <Tabs defaultValue="airport" className="w-full">
            <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 mb-8">
              <TabsTrigger value="airport">Airport Services</TabsTrigger>
              <TabsTrigger value="accommodation">Accommodation</TabsTrigger>
              <TabsTrigger value="transport">Transportation</TabsTrigger>
              <TabsTrigger value="assistance">Assistance</TabsTrigger>
            </TabsList>

            {/* Airport Services */}
            <TabsContent value="airport" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Plane className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>Fast-Track Check-in</CardTitle>
                    <CardDescription>Skip airport queues with priority service</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Priority check-in desk
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Dedicated baggage drop
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Airport staff assistance
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Book Now - $49.99</Button>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Users className="h-8 w-8 text-accent mb-2" />
                    <CardTitle>Luggage Assistance</CardTitle>
                    <CardDescription>Professional baggage handling service</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Baggage pickup
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Secure storage
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Delivery to gate
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Book Now - $39.99</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Accommodation */}
            <TabsContent value="accommodation" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Hotel className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>Hotel Booking</CardTitle>
                    <CardDescription>Book hotels near your airport</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> 500+ partner hotels
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Best rates guaranteed
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Free cancellation
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Browse Hotels</Button>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Clock className="h-8 w-8 text-accent mb-2" />
                    <CardTitle>Airport Lounge Access</CardTitle>
                    <CardDescription>Premium lounge experience</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> WiFi & charging
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Food & beverages
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Shower facilities
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Reserve - $59.99</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Transportation */}
            <TabsContent value="transport" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <MapPin className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>Airport Pickup & Drop-off</CardTitle>
                    <CardDescription>Reliable transportation service</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Professional drivers
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Modern fleet
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Real-time tracking
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Book Ride</Button>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Plane className="h-8 w-8 text-accent mb-2" />
                    <CardTitle>Car Rental</CardTitle>
                    <CardDescription>Self-drive options available</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Competitive rates
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Insurance included
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> 24/7 roadside support
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Rent Car</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            {/* Assistance */}
            <TabsContent value="assistance" className="space-y-4">
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <FileText className="h-8 w-8 text-primary mb-2" />
                    <CardTitle>Visa Assistance</CardTitle>
                    <CardDescription>Expert documentation support</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Visa guidance
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Document review
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Application support
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Get Help - $99</Button>
                  </CardContent>
                </Card>

                <Card className="border-border hover:shadow-lg transition">
                  <CardHeader>
                    <Clock className="h-8 w-8 text-accent mb-2" />
                    <CardTitle>24/7 Travel Concierge</CardTitle>
                    <CardDescription>Round-the-clock support</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-2 text-sm text-muted-foreground mb-4">
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Phone support
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Chat assistance
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="text-primary">✓</span> Emergency help
                      </li>
                    </ul>
                    <Button className="w-full bg-primary hover:bg-primary/90">Contact Now</Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>

          {/* CTA */}
          <div className="mt-16 text-center">
            <h2 className="text-2xl font-bold text-foreground mb-4">Need Help Choosing Services?</h2>
            <p className="text-muted-foreground mb-6">
              Our travel experts can guide you through the best options for your journey
            </p>
            <Button size="lg" className="bg-primary hover:bg-primary/90">
              Chat with Concierge
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
