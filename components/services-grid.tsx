"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plane, MapPin, Hotel, CreditCard, FileText, Clock } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Fast-Track Check-in",
    description: "Skip the airport queues with our fast-track assistance and priority service",
    color: "text-primary",
  },
  {
    icon: FileText,
    title: "Digital Boarding Pass",
    description: "Generate and manage your boarding pass digitally on your phone",
    color: "text-accent",
  },
  {
    icon: Hotel,
    title: "Hotel & Accommodation",
    description: "Book hotels and short stays directly through our platform",
    color: "text-primary",
  },
  {
    icon: MapPin,
    title: "Transportation",
    description: "Airport pickup & drop-off with reliable transportation partners",
    color: "text-accent",
  },
  {
    icon: CreditCard,
    title: "Visa Assistance",
    description: "Expert guidance and support for visa requirements and documentation",
    color: "text-primary",
  },
  {
    icon: Clock,
    title: "24/7 Concierge",
    description: "Round-the-clock travel support and assistance for all your needs",
    color: "text-accent",
  },
]

export function ServicesGrid() {
  return (
    <section className="py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need for a seamless travel experience, from check-in to accommodation
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card key={index} className="hover:shadow-lg transition border-border">
                <CardHeader>
                  <Icon className={`h-8 w-8 mb-3 ${service.color}`} />
                  <CardTitle className="text-foreground">{service.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-muted-foreground">{service.description}</CardDescription>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
