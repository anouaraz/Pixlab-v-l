import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Define which paths are protected (require authentication)
  const isAdminPath = path.startsWith("/admin")
  const isWriterPath = path.startsWith("/writer")
  const isProtectedPath = isAdminPath || isWriterPath

  // Get the authentication cookie
  const authSession = request.cookies.get("auth_session")?.value

  let isAuthenticated = false
  let userRole = null

  if (authSession) {
    try {
      const session = JSON.parse(authSession)
      const now = Date.now()
      const lastActivity = session.lastActivity || session.createdAt || 0
      const inactivityTime = now - lastActivity

      // Check if session is still valid (less than 1 hour of inactivity)
      isAuthenticated = session.isLoggedIn && inactivityTime < 3600000
      userRole = session.role
    } catch (error) {
      console.error("Failed to parse session in middleware:", error)
      isAuthenticated = false
    }
  }

  // If the path is protected and the user is not authenticated, redirect to login
  if (isProtectedPath && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url)
    // Add the original URL as a parameter to redirect after login
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname)
    const response = NextResponse.redirect(loginUrl)

    // Clear the expired session cookie
    response.cookies.set({
      name: "auth_session",
      value: "",
      expires: new Date(0),
      path: "/",
    })

    return response
  }

  // Role-based access control
  if (isAuthenticated && userRole) {
    // Admin trying to access writer area - redirect to admin
    if (isWriterPath && userRole === "admin") {
      return NextResponse.redirect(new URL("/admin/posts", request.url))
    }

    // Writer trying to access admin area - redirect to writer
    if (isAdminPath && userRole === "writer") {
      return NextResponse.redirect(new URL("/writer/posts", request.url))
    }
  }

  // If the user is already authenticated and trying to access login page, redirect appropriately
  if (isAuthenticated && path === "/login") {
    if (userRole === "admin") {
      return NextResponse.redirect(new URL("/admin/posts", request.url))
    } else if (userRole === "writer") {
      return NextResponse.redirect(new URL("/writer/posts", request.url))
    }
  }

  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: ["/admin/:path*", "/writer/:path*", "/login"],
}
