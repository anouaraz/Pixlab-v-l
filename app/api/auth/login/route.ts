import { cookies } from "next/headers"
import { type NextRequest, NextResponse } from "next/server"

export async function POST(request: NextRequest) {
  try {
    const { email, password } = await request.json()

    // Validate input
    if (!email || !password) {
      return NextResponse.json({ message: "Email and password are required" }, { status: 400 })
    }

    // Call the PHP API to verify credentials
    const apiUrl = "http://localhost/devproject/nexjsphpmysql/api/"
    const response = await fetch(apiUrl, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
    })

    if (!response.ok) {
      return NextResponse.json({ message: "Failed to connect to authentication service" }, { status: 500 })
    }

    const users = await response.json()

    // Find user with matching email and password
    const user = users.find((user: any) => user.email === email && user.password === password)

    if (!user) {
      return NextResponse.json({ message: "Invalid email or password" }, { status: 401 })
    }

    // Create a session by setting a cookie
    // In a production app, you should use a more secure method with encryption
    const oneDay = 24 * 60 * 60 * 1000
    const userSession = {
      id: user.id,
      name: user.name,
      email: user.email,
      isLoggedIn: true,
    }

    const cookieStore = await cookies()
    cookieStore.set({
      name: "auth_session",
      value: JSON.stringify(userSession),
      httpOnly: true,
      path: "/",
      secure: process.env.NODE_ENV === "production",
      maxAge: oneDay,
      sameSite: "lax",
    })

    return NextResponse.json(
      {
        message: "Login successful",
        user: {
          id: user.id,
          name: user.name,
          email: user.email,
        },
      },
      { status: 200 },
    )
  } catch (error) {
    console.error("Login error:", error)
    return NextResponse.json({ message: "An error occurred during login" }, { status: 500 })
  }
}
