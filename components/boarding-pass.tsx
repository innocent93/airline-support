"use client"

import { useRef } from "react"
import { Button } from "@/components/ui/button"
import { Download, Share2, Printer } from "lucide-react"

interface BoardingPassProps {
  passengerName: string
  flightNumber: string
  from: string
  to: string
  date: string
  time: string
  seatNumber: string
  boardingGroup: string
  qrCode?: string
}

export function BoardingPass({
  passengerName,
  flightNumber,
  from,
  to,
  date,
  time,
  seatNumber,
  boardingGroup,
  qrCode = "https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=BP123456789",
}: BoardingPassProps) {
  const passRef = useRef<HTMLDivElement>(null)

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // In production, would use a library like html2pdf or similar
    console.log("Downloading boarding pass as PDF")
  }

  const handleShare = () => {
    // Share boarding pass details
    const shareText = `My boarding pass for flight ${flightNumber} from ${from} to ${to} on ${date}`
    if (navigator.share) {
      navigator.share({
        title: "Boarding Pass",
        text: shareText,
      })
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Boarding Pass */}
      <div
        ref={passRef}
        className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground rounded-xl overflow-hidden shadow-2xl"
        style={{ maxWidth: "600px", margin: "0 auto" }}
      >
        {/* Header */}
        <div className="p-6 border-b-2 border-primary-foreground/30">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold">BOARDING PASS</h2>
            <span className="text-sm opacity-80">SkyEase</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="p-6 space-y-6">
          {/* Passenger Name */}
          <div>
            <p className="text-xs opacity-75 mb-1">PASSENGER</p>
            <p className="text-xl font-bold tracking-wide">{passengerName}</p>
          </div>

          {/* Flight Route */}
          <div className="grid grid-cols-3 gap-4 items-end">
            {/* From */}
            <div>
              <p className="text-xs opacity-75 mb-1">FROM</p>
              <p className="text-2xl font-bold">{from}</p>
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className="w-12 h-1 bg-primary-foreground"></div>
            </div>

            {/* To */}
            <div>
              <p className="text-xs opacity-75 mb-1">TO</p>
              <p className="text-2xl font-bold">{to}</p>
            </div>
          </div>

          {/* Flight Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-primary-foreground/30">
            <div>
              <p className="text-xs opacity-75">FLIGHT</p>
              <p className="font-bold text-lg">{flightNumber}</p>
            </div>
            <div>
              <p className="text-xs opacity-75">DATE</p>
              <p className="font-bold text-lg">{date}</p>
            </div>
            <div>
              <p className="text-xs opacity-75">TIME</p>
              <p className="font-bold text-lg">{time}</p>
            </div>
            <div>
              <p className="text-xs opacity-75">SEAT</p>
              <p className="font-bold text-lg">{seatNumber}</p>
            </div>
          </div>

          {/* Boarding Group & QR Code */}
          <div className="flex items-center justify-between pt-4 border-t border-primary-foreground/30">
            <div>
              <p className="text-xs opacity-75">BOARDING GROUP</p>
              <p className="text-3xl font-bold">{boardingGroup}</p>
            </div>
            <div className="bg-white p-2 rounded">
              <img
                src={qrCode || "/placeholder.svg"}
                alt="Boarding Pass QR Code"
                width={120}
                height={120}
                className="w-32 h-32"
              />
            </div>
          </div>

          {/* Footer Info */}
          <div className="text-xs opacity-75 pt-4 border-t border-primary-foreground/30">
            <p>Keep this boarding pass for your records</p>
            <p className="mt-1">Boarding starts 45 minutes before departure</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3 mt-6 flex-wrap justify-center">
        <Button onClick={handlePrint} className="bg-primary hover:bg-primary/90" variant="default">
          <Printer className="mr-2 h-4 w-4" />
          Print Pass
        </Button>
        <Button onClick={handleDownload} variant="outline" className="border-border bg-transparent">
          <Download className="mr-2 h-4 w-4" />
          Download PDF
        </Button>
        <Button onClick={handleShare} variant="outline" className="border-border bg-transparent">
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>
    </div>
  )
}
