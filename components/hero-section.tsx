"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight, Plane, MapPin, Clock } from "lucide-react"
import Link from "next/link"

export function HeroSection() {
  return (
    <section className="relative py-16 md:py-24 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5 overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -mr-32 -mt-32" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-accent/10 rounded-full blur-3xl -ml-32 -mb-32" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
              Your Complete <span className="text-primary">Travel Companion</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Fast-track check-in, digital boarding passes, hotel bookings, and 24/7 travel support all in one platform.
              Skip the queues, embrace seamless travel.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link href="/signup">
                <Button size="lg" className="bg-primary hover:bg-primary/90 w-full sm:w-auto">
                  Get Started
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Explore Services
                </Button>
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 text-sm">
              <div>
                <div className="font-bold text-primary text-lg">10K+</div>
                <div className="text-muted-foreground">Travelers Helped</div>
              </div>
              <div>
                <div className="font-bold text-primary text-lg">50+</div>
                <div className="text-muted-foreground">Airports</div>
              </div>
              <div>
                <div className="font-bold text-primary text-lg">24/7</div>
                <div className="text-muted-foreground">Support</div>
              </div>
            </div>
          </div>

          {/* Right Visual */}
          <div className="relative h-96 md:h-full">
            <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 rounded-3xl blur-2xl" />
            <div className="relative bg-gradient-to-br from-primary/10 to-accent/10 rounded-3xl p-8 h-full flex flex-col justify-center">
              <div className="space-y-6">
                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <Plane className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Digital Check-in</h3>
                    <p className="text-sm text-muted-foreground">Online boarding pass in seconds</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <MapPin className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Fast-Track Service</h3>
                    <p className="text-sm text-muted-foreground">Skip airport queues with priority</p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border">
                  <Clock className="h-6 w-6 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">24/7 Concierge</h3>
                    <p className="text-sm text-muted-foreground">Round-the-clock travel assistance</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
