import { type NextRequest, NextResponse } from "next/server"

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname

  // Define which paths are protected (require authentication)
  const isProtectedPath = path.startsWith("/admin")

  // Get the authentication cookie
  const authSession = request.cookies.get("auth_session")?.value

  // Check if the user is authenticated
  const isAuthenticated = authSession ? JSON.parse(authSession).isLoggedIn : false

  // If the path is protected and the user is not authenticated, redirect to login
  if (isProtectedPath && !isAuthenticated) {
    const loginUrl = new URL("/login", request.url)
    // Add the original URL as a parameter to redirect after login
    loginUrl.searchParams.set("callbackUrl", request.nextUrl.pathname)
    return NextResponse.redirect(loginUrl)
  }

  // If the user is already authenticated and trying to access login page, redirect to admin
  if (path === "/login" && isAuthenticated) {
    return NextResponse.redirect(new URL("/admin/posts", request.url))
  }

  return NextResponse.next()
}

// Configure which paths the middleware should run on
export const config = {
  matcher: ["/admin/:path*", "/login"],
}
