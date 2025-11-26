"use client"

import { Navigation } from "@/components/navigation"
import { BoardingPass } from "@/components/boarding-pass"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { CheckCircle, Clock, AlertCircle } from "lucide-react"
import Link from "next/link"

export default function BoardingPassPage() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="py-12 bg-gradient-to-b from-primary/5 to-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center gap-2 mb-4">
              <CheckCircle className="h-8 w-8 text-accent" />
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">Your Boarding Pass is Ready</h1>
            </div>
            <p className="text-lg text-muted-foreground">Save, print, or share your digital boarding pass</p>
          </div>

          {/* Status Cards */}
          <div className="grid md:grid-cols-3 gap-4 mb-12">
            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <CheckCircle className="h-5 w-5 text-accent flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Check-in Complete</h3>
                    <p className="text-sm text-muted-foreground">Your seat has been assigned</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Boarding in 6 Hours</h3>
                    <p className="text-sm text-muted-foreground">Starts 45 minutes early</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border bg-card">
              <CardContent className="pt-6">
                <div className="flex items-start gap-3">
                  <AlertCircle className="h-5 w-5 text-primary flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="font-semibold text-foreground">Arrive 2-3 Hours Early</h3>
                    <p className="text-sm text-muted-foreground">For international flights</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Boarding Pass Component */}
          <div className="mb-12">
            <BoardingPass
              passengerName="JOHN DOE"
              flightNumber="SA-450"
              from="LAX"
              to="JFK"
              date="DEC 28"
              time="10:30"
              seatNumber="12A"
              boardingGroup="A"
              qrCode="https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BP-SA450-JOHNDOE-12A"
            />
          </div>

          {/* Important Information */}
          <Card className="border-border max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Before You Travel</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold text-foreground mb-2">What to Bring:</h4>
                <ul className="space-y-1 text-sm text-muted-foreground list-disc list-inside">
                  <li>Valid passport or government-issued ID</li>
                  <li>Digital or printed boarding pass</li>
                  <li>Travel insurance documents (if applicable)</li>
                  <li>Any required visas or travel permits</li>
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-foreground mb-2">Fast-Track Services:</h4>
                <p className="text-sm text-muted-foreground">
                  You have fast-track check-in enabled. Skip the queues and use the priority lane.
                </p>
              </div>

              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-1">Need Additional Support?</h4>
                <p className="text-sm text-muted-foreground mb-3">
                  Our 24/7 concierge team is available to assist with any travel needs.
                </p>
                <Button size="sm" className="bg-accent hover:bg-accent/90">
                  Contact Support
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Footer Actions */}
          <div className="flex gap-3 justify-center mt-8 flex-wrap">
            <Link href="/dashboard">
              <Button variant="outline" className="border-border bg-transparent">
                Back to Dashboard
              </Button>
            </Link>
            <Link href="/services">
              <Button className="bg-primary hover:bg-primary/90">Browse More Services</Button>
            </Link>
          </div>
        </div>
      </div>
    </main>
  )
}
