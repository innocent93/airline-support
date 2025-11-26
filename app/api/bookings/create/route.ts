import { type NextRequest, NextResponse } from "next/server"

interface CreateBookingRequest {
  userId: string
  flightNumber: string
  airline: string
  departureCity: string
  destinationCity: string
  departureDate: string
  passengers: number
}

export async function POST(request: NextRequest) {
  try {
    const body: CreateBookingRequest = await request.json()

    // Validate required fields
    const requiredFields = [
      "userId",
      "flightNumber",
      "airline",
      "departureCity",
      "destinationCity",
      "departureDate",
      "passengers",
    ]
    for (const field of requiredFields) {
      if (!body[field as keyof CreateBookingRequest]) {
        return NextResponse.json({ error: `Missing required field: ${field}` }, { status: 400 })
      }
    }

    // In production, you would:
    // 1. Validate user exists
    // 2. Check flight availability
    // 3. Create booking record
    // 4. Process payment if applicable

    const bookingId = `BK-${Date.now()}`

    console.log("Booking created:", bookingId)

    return NextResponse.json(
      {
        success: true,
        message: "Booking created successfully",
        booking: {
          id: bookingId,
          ...body,
          status: "confirmed",
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Booking creation error:", error)
    return NextResponse.json({ error: "Failed to create booking" }, { status: 500 })
  }
}
