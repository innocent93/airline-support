"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { MessageCircle } from "lucide-react"

export function AbsentialCheckinForm() {
  const [formData, setFormData] = useState({
    flightNumber: "",
    flightDate: "",
    airport: "Murtala Muhammed International Airport (Lagos)",
    passengerName: "",
    phoneNumber: "",
  })

  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const generateWhatsAppMessage = () => {
    const message = `Hi! I need absential check-in assistance for my flight.

Flight Details:
- Flight Number: ${formData.flightNumber}
- Date: ${formData.flightDate}
- Airport: ${formData.airport}
- Passenger Name: ${formData.passengerName}
- Contact: ${formData.phoneNumber}

Could you please assist me with fast-track check-in and skipping airport queues? I'm ready to provide any required documents.`

    return encodeURIComponent(message)
  }

  const handleGetHelp = () => {
    if (!formData.flightNumber || !formData.flightDate || !formData.passengerName || !formData.phoneNumber) {
      alert("Please fill in all required fields")
      return
    }

    const whatsappLink = `https://wa.me/YOUR_WHATSAPP_NUMBER?text=${generateWhatsAppMessage()}`
    window.open(whatsappLink, "_blank")
    setSubmitted(true)
  }

  return (
    <div className="space-y-6">
      <Card className="border-border bg-gradient-to-r from-primary/5 to-accent/5">
        <CardHeader>
          <div className="flex items-center gap-2 mb-2">
            <MessageCircle className="h-6 w-6 text-primary" />
            <CardTitle>Absential Check-in Service</CardTitle>
          </div>
          <CardDescription>
            Skip airport queues with our protocol officer. No need to wait in line - we handle your documentation and
            fast-track you through check-in!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="bg-white/50 p-4 rounded-lg mb-6">
            <h4 className="font-semibold text-foreground mb-3">How it works:</h4>
            <ol className="space-y-2 text-sm text-muted-foreground">
              <li className="flex gap-3">
                <span className="text-primary font-bold">1.</span>
                <span>Fill in your flight details below</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">2.</span>
                <span>Click "Get Help" to contact us via WhatsApp</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">3.</span>
                <span>Our protocol officer will guide you on requirements and meetup point</span>
              </li>
              <li className="flex gap-3">
                <span className="text-primary font-bold">4.</span>
                <span>Enjoy fast-track check-in while we handle your documents</span>
              </li>
            </ol>
          </div>
        </CardContent>
      </Card>

      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-lg">Your Flight Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Flight Number *</label>
            <Input
              type="text"
              name="flightNumber"
              placeholder="e.g., BA784, AC123"
              value={formData.flightNumber}
              onChange={handleChange}
              className="border-border"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Flight Date *</label>
            <Input
              type="date"
              name="flightDate"
              value={formData.flightDate}
              onChange={handleChange}
              className="border-border"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Airport *</label>
            <select
              name="airport"
              value={formData.airport}
              onChange={handleChange}
              className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            >
              <option value="Murtala Muhammed International Airport (Lagos)">
                Murtala Muhammed International Airport (Lagos)
              </option>
              <option value="Nnamdi Azikiwe International Airport (Abuja)">
                Nnamdi Azikiwe International Airport (Abuja)
              </option>
              <option value="Port Harcourt International Airport">Port Harcourt International Airport</option>
              <option value="Mallam Aminu Kano International Airport (Kano)">
                Mallam Aminu Kano International Airport (Kano)
              </option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Passenger Name *</label>
            <Input
              type="text"
              name="passengerName"
              placeholder="Full name as on ticket"
              value={formData.passengerName}
              onChange={handleChange}
              className="border-border"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-2">Phone Number *</label>
            <Input
              type="tel"
              name="phoneNumber"
              placeholder="+234 123 456 7890"
              value={formData.phoneNumber}
              onChange={handleChange}
              className="border-border"
            />
          </div>

          <Button
            onClick={handleGetHelp}
            size="lg"
            className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center gap-2"
          >
            <MessageCircle className="h-5 w-5" />
            Get Help via WhatsApp
          </Button>

          {submitted && (
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-sm text-green-800">
              Your message has been sent to WhatsApp. Our protocol officer will respond shortly!
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-accent/50 bg-accent/5">
        <CardContent className="pt-6">
          <h4 className="font-semibold text-foreground mb-3">Pricing:</h4>
          <div className="space-y-2 text-sm">
            <p className="flex justify-between">
              <span className="text-muted-foreground">Standard Fast-Track Check-in:</span>
              <span className="font-semibold text-primary">₦15,000</span>
            </p>
            <p className="flex justify-between">
              <span className="text-muted-foreground">VIP (Priority + Luggage Handling):</span>
              <span className="font-semibold text-primary">₦25,000</span>
            </p>
            <p className="flex justify-between">
              <span className="text-muted-foreground">Family Package (4 people):</span>
              <span className="font-semibold text-primary">₦50,000</span>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
