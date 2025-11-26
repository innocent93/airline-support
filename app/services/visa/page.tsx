"use client"

import { Navigation } from "@/components/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import { CheckCircle, AlertCircle } from "lucide-react"

export default function VisaAssistance() {
  const [selectedCountry, setSelectedCountry] = useState("")
  const [visaType, setVisaType] = useState("")

  const countries = [
    { code: "US", name: "United States" },
    { code: "UK", name: "United Kingdom" },
    { code: "CA", name: "Canada" },
    { code: "AU", name: "Australia" },
    { code: "JP", name: "Japan" },
    { code: "SG", name: "Singapore" },
    { code: "AE", name: "United Arab Emirates" },
    { code: "FR", name: "France" },
  ]

  const visaServices = [
    {
      id: 1,
      type: "Tourist Visa",
      duration: "30-90 days",
      price: 99,
      processingTime: "5-7 business days",
    },
    {
      id: 2,
      type: "Business Visa",
      duration: "30-180 days",
      price: 149,
      processingTime: "7-10 business days",
    },
    {
      id: 3,
      type: "Work Visa",
      duration: "1-3 years",
      price: 199,
      processingTime: "15-20 business days",
    },
    {
      id: 4,
      type: "Transit Visa",
      duration: "72 hours",
      price: 59,
      processingTime: "2-3 business days",
    },
  ]

  const requirements = [
    "Valid passport (6+ months validity)",
    "Passport-sized photograph",
    "Proof of travel (flight booking)",
    "Accommodation proof",
    "Proof of funds",
    "Travel insurance",
  ]

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <h1 className="text-4xl font-bold text-foreground mb-8">Visa Assistance</h1>

          <div className="grid lg:grid-cols-3 gap-8 mb-12">
            {/* Left: Selection */}
            <div className="lg:col-span-2">
              <Card className="border-border mb-6">
                <CardHeader>
                  <CardTitle>Select Destination Country</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
                    {countries.map((country) => (
                      <button
                        key={country.code}
                        onClick={() => setSelectedCountry(country.code)}
                        className={`p-3 rounded-lg border-2 transition text-sm font-medium ${
                          selectedCountry === country.code
                            ? "border-primary bg-primary/10 text-primary"
                            : "border-border text-foreground hover:bg-muted"
                        }`}
                      >
                        {country.name}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {selectedCountry && (
                <Card className="border-border">
                  <CardHeader>
                    <CardTitle>Select Visa Type</CardTitle>
                    <CardDescription>Choose the visa that suits your travel purpose</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {visaServices.map((service) => (
                        <button
                          key={service.id}
                          onClick={() => setVisaType(service.id.toString())}
                          className={`w-full p-4 rounded-lg border-2 transition text-left ${
                            visaType === service.id.toString()
                              ? "border-primary bg-primary/5"
                              : "border-border hover:bg-muted/50"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <h4 className="font-semibold text-foreground">{service.type}</h4>
                              <p className="text-sm text-muted-foreground">Valid for {service.duration}</p>
                            </div>
                            <div className="text-right">
                              <p className="font-bold text-primary text-lg">${service.price}</p>
                              <p className="text-xs text-muted-foreground">{service.processingTime}</p>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              )}
            </div>

            {/* Right: Requirements & Info */}
            <div className="space-y-6">
              <Card className="border-border">
                <CardHeader>
                  <CardTitle className="text-lg">Required Documents</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {requirements.map((req, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-accent/50 bg-accent/5">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-3 mb-4">
                    <AlertCircle className="h-5 w-5 text-accent flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-foreground mb-2">Need Expert Help?</h4>
                      <p className="text-sm text-muted-foreground mb-4">
                        Our visa experts can guide you through the entire application process
                      </p>
                      <Button size="sm" className="bg-accent hover:bg-accent/90 w-full">
                        Consult Expert
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Bottom Action */}
          {selectedCountry && visaType && (
            <Card className="border-border">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">Ready to proceed?</h3>
                    <p className="text-sm text-muted-foreground">
                      Our team will guide you through each step of the visa process
                    </p>
                  </div>
                  <Button className="bg-primary hover:bg-primary/90 text-lg px-8">Start Application</Button>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </main>
  )
}
