import { type NextRequest, NextResponse } from "next/server"

interface RegisterRequest {
  firstName: string
  lastName: string
  email: string
  phone: string
  password: string
}

export async function POST(request: NextRequest) {
  try {
    const body: RegisterRequest = await request.json()

    // Validate required fields
    if (!body.email || !body.password || !body.firstName || !body.lastName) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(body.email)) {
      return NextResponse.json({ error: "Invalid email format" }, { status: 400 })
    }

    // Validate password strength
    if (body.password.length < 8) {
      return NextResponse.json({ error: "Password must be at least 8 characters" }, { status: 400 })
    }

    // In production, you would:
    // 1. Hash the password
    // 2. Check if user exists in database
    // 3. Create new user record
    // 4. Return JWT token

    console.log("User registration attempt:", body.email)

    return NextResponse.json(
      {
        success: true,
        message: "User registered successfully",
        user: {
          id: `user_${Date.now()}`,
          email: body.email,
          firstName: body.firstName,
          lastName: body.lastName,
          userType: "passenger",
        },
        token: `token_${Date.now()}`,
      },
      { status: 201 },
    )
  } catch (error) {
    console.error("Registration error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
