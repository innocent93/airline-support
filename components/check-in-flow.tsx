"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { CheckCircle, Clock, Plane } from "lucide-react"

type CheckInStep = "select" | "details" | "luggage" | "confirm" | "complete"

export function CheckInFlow() {
  const [currentStep, setCurrentStep] = useState<CheckInStep>("select")
  const [selectedFlight, setSelectedFlight] = useState("")
  const [checkInData, setCheckInData] = useState({
    passengerName: "",
    seatPreference: "any",
    luggageCount: 1,
    specialAssistance: false,
    notes: "",
  })

  // Mock flights
  const flights = [
    {
      id: "LAX-JFK-001",
      from: "LAX",
      to: "JFK",
      date: "2025-12-28",
      time: "10:30 AM",
      airline: "SkyAir",
      flightNumber: "SA-450",
    },
    {
      id: "LAX-MIA-002",
      from: "LAX",
      to: "MIA",
      date: "2026-01-15",
      time: "2:15 PM",
      airline: "SkyAir",
      flightNumber: "SA-780",
    },
  ]

  const handleFlightSelect = (flightId: string) => {
    setSelectedFlight(flightId)
    setCurrentStep("details")
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setCheckInData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, checked } = e.target
    setCheckInData((prev) => ({
      ...prev,
      [name]: checked,
    }))
  }

  const handleLuggageChange = (count: number) => {
    setCheckInData((prev) => ({
      ...prev,
      luggageCount: Math.max(1, Math.min(count, 5)),
    }))
  }

  const completeCheckIn = () => {
    console.log("Check-in completed:", checkInData)
    setCurrentStep("complete")
  }

  const resetFlow = () => {
    setCurrentStep("select")
    setSelectedFlight("")
    setCheckInData({
      passengerName: "",
      seatPreference: "any",
      luggageCount: 1,
      specialAssistance: false,
      notes: "",
    })
  }

  return (
    <div className="space-y-6">
      {/* Progress Steps */}
      <div className="flex items-center justify-between mb-8">
        {["select", "details", "luggage", "confirm", "complete"].map((step, index) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition ${
                currentStep === step
                  ? "bg-primary text-primary-foreground"
                  : ["select", "details", "luggage", "confirm"].includes(step) &&
                      ["select", "details", "luggage", "confirm", "complete"].indexOf(currentStep) >
                        ["select", "details", "luggage", "confirm", "complete"].indexOf(step)
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-muted-foreground"
              }`}
            >
              {index + 1}
            </div>
            {index < 4 && (
              <div
                className={`h-1 w-16 mx-2 transition ${
                  ["select", "details", "luggage", "confirm", "complete"].indexOf(currentStep) > index
                    ? "bg-primary"
                    : "bg-muted"
                }`}
              />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: Select Flight */}
      {currentStep === "select" && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Select Your Flight</CardTitle>
            <CardDescription>Choose the flight you want to check in for</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {flights.map((flight) => (
                <button
                  key={flight.id}
                  onClick={() => handleFlightSelect(flight.id)}
                  className="w-full p-4 border border-border rounded-lg hover:bg-muted/50 transition text-left"
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-3">
                      <Plane className="h-5 w-5 text-primary" />
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {flight.from} → {flight.to}
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {flight.airline} {flight.flightNumber}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-foreground">{flight.time}</p>
                      <p className="text-xs text-muted-foreground">{flight.date}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 2: Enter Details */}
      {currentStep === "details" && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Passenger Details</CardTitle>
            <CardDescription>Enter your check-in information</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Full Name</label>
                <Input
                  name="passengerName"
                  value={checkInData.passengerName}
                  onChange={handleInputChange}
                  placeholder="John Doe"
                  className="bg-input border-border"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Seat Preference</label>
                <div className="grid grid-cols-3 gap-2">
                  {["window", "middle", "aisle", "any"].map((pref) => (
                    <button
                      key={pref}
                      onClick={() => setCheckInData((prev) => ({ ...prev, seatPreference: pref }))}
                      className={`p-2 rounded-lg border transition capitalize ${
                        checkInData.seatPreference === pref
                          ? "bg-primary text-primary-foreground border-primary"
                          : "border-border hover:bg-muted"
                      }`}
                    >
                      {pref}
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex items-center gap-3 p-3 border border-border rounded-lg cursor-pointer hover:bg-muted/50 transition">
                <input
                  type="checkbox"
                  name="specialAssistance"
                  checked={checkInData.specialAssistance}
                  onChange={handleCheckboxChange}
                  className="rounded"
                />
                <span className="text-foreground">I need special assistance</span>
              </label>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Special Requests</label>
                <textarea
                  name="notes"
                  value={checkInData.notes}
                  onChange={handleInputChange}
                  placeholder="Any special requests or notes..."
                  className="w-full p-3 bg-input border border-border rounded-lg text-foreground placeholder-muted-foreground resize-none"
                  rows={3}
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setCurrentStep("select")}>
                  Back
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={() => setCurrentStep("luggage")}>
                  Next
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 3: Luggage Details */}
      {currentStep === "luggage" && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Luggage Information</CardTitle>
            <CardDescription>Specify your luggage details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-foreground mb-4">Number of Luggage Pieces</label>
                <div className="flex items-center justify-center gap-4">
                  <Button
                    variant="outline"
                    onClick={() => handleLuggageChange(checkInData.luggageCount - 1)}
                    className="px-4"
                  >
                    −
                  </Button>
                  <span className="text-3xl font-bold text-primary w-20 text-center">{checkInData.luggageCount}</span>
                  <Button
                    variant="outline"
                    onClick={() => handleLuggageChange(checkInData.luggageCount + 1)}
                    className="px-4"
                  >
                    +
                  </Button>
                </div>
              </div>

              <div className="bg-accent/10 border border-accent/30 rounded-lg p-4">
                <h4 className="font-semibold text-foreground mb-2">Luggage Assistance Options</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Free luggage assistance included</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Baggage handling by airport staff</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>Priority luggage loading</span>
                  </li>
                </ul>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setCurrentStep("details")}>
                  Back
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={() => setCurrentStep("confirm")}>
                  Review
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 4: Confirm */}
      {currentStep === "confirm" && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle>Confirm Check-in</CardTitle>
            <CardDescription>Review your check-in details before submitting</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="border border-border rounded-lg p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Passenger Name:</span>
                  <span className="font-semibold text-foreground">{checkInData.passengerName || "Not specified"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Seat Preference:</span>
                  <span className="font-semibold text-foreground capitalize">{checkInData.seatPreference}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Luggage Pieces:</span>
                  <span className="font-semibold text-foreground">{checkInData.luggageCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Special Assistance:</span>
                  <span className="font-semibold text-foreground">{checkInData.specialAssistance ? "Yes" : "No"}</span>
                </div>
              </div>

              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4 flex gap-3">
                <Clock className="h-5 w-5 text-primary flex-shrink-0" />
                <div>
                  <h4 className="font-semibold text-foreground mb-1">Check-in Window</h4>
                  <p className="text-sm text-muted-foreground">You can check in 24 hours before departure</p>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button variant="outline" onClick={() => setCurrentStep("luggage")}>
                  Back
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90" onClick={completeCheckIn}>
                  Complete Check-in
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Step 5: Success */}
      {currentStep === "complete" && (
        <Card className="border-border border-primary/50 bg-primary/5">
          <CardHeader>
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="h-8 w-8 text-primary" />
              <CardTitle>Check-in Successful!</CardTitle>
            </div>
            <CardDescription>Your online check-in has been completed</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="bg-card border border-border rounded-lg p-4 space-y-3">
                <h4 className="font-semibold text-foreground">Next Steps:</h4>
                <ol className="space-y-2 text-sm text-muted-foreground list-decimal list-inside">
                  <li>Visit the airport 2-3 hours before departure</li>
                  <li>Go to baggage drop (if needed)</li>
                  <li>Proceed to security</li>
                  <li>Head to your boarding gate</li>
                </ol>
              </div>

              <Button className="w-full bg-primary hover:bg-primary/90">View Boarding Pass</Button>
              <Button variant="outline" className="w-full border-border bg-transparent" onClick={resetFlow}>
                New Check-in
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
