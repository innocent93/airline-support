import { type NextRequest, NextResponse } from "next/server"

interface QRRequest {
  data: string
  size?: number
}

export async function POST(request: NextRequest) {
  try {
    const body: QRRequest = await request.json()

    if (!body.data) {
      return NextResponse.json({ error: "Data is required" }, { status: 400 })
    }

    // Use external QR code service
    const size = body.size || 200
    const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(body.data)}`

    return NextResponse.json({
      success: true,
      qrCode: qrUrl,
    })
  } catch (error) {
    console.error("QR generation error:", error)
    return NextResponse.json({ error: "Failed to generate QR code" }, { status: 500 })
  }
}
