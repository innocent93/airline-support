import { type NextRequest, NextResponse } from "next/server"

export async function GET(request: NextRequest) {
  try {
    // In production, you would query actual database with pagination

    const users = [
      { id: "user_1", name: "Alice Johnson", email: "alice@example.com", bookings: 12, status: "active" },
      { id: "user_2", name: "Bob Smith", email: "bob@example.com", bookings: 8, status: "active" },
      { id: "user_3", name: "Carol Davis", email: "carol@example.com", bookings: 7, status: "active" },
      { id: "user_4", name: "David Lee", email: "david@example.com", bookings: 6, status: "inactive" },
      { id: "user_5", name: "Emma Wilson", email: "emma@example.com", bookings: 5, status: "active" },
    ]

    return NextResponse.json({
      success: true,
      users,
      total: users.length,
    })
  } catch (error) {
    console.error("Users fetch error:", error)
    return NextResponse.json({ error: "Failed to fetch users" }, { status: 500 })
  }
}
