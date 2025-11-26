import { type NextRequest, NextResponse } from "next/server"

interface BookServiceRequest {
  userId: string
  bookingId: string
  serviceType: "fast-track" | "luggage" | "hotel" | "transportation" | "visa"
  serviceDetails: Record<string, any>
}

export async function POST(request: NextRequest) {
  try {
    const body: BookServiceRequest = await request.json()

    if (!body.userId || !body.bookingId || !body.serviceType) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Service pricing
    const servicePrices: Record<string, number> = {
      "fast-track": 49.99,
      luggage: 39.99,
      hotel: 150,
      transportation: 65,
      visa: 99,
    }

    const price = servicePrices[body.serviceType] || 0

    // In production, you would:
    // 1. Process payment
    // 2. Create service booking record
    // 3. Send confirmation email

    const serviceId = `SVC-${Date.now()}`

    console.log("Service booked:", serviceId)

    return NextResponse.json(
      {
        success: true,
        message: "Service booked successfully",
        service: {
          id: serviceId,
          bookingId: body.bookingId,
          serviceType: body.serviceType,
          price,
          status: "confirmed",
          details: body.serviceDetails,
          createdAt: new Date().toISOString(),
        },
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Service booking error:", error)
    return NextResponse.json({ error: "Failed to book service" }, { status: 500 })
  }
}
