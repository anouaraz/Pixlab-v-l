import { cookies } from "next/headers"

export async function getSession() {
  const cookieStore = await cookies()
  const authCookie = cookieStore.get("auth_session")

  if (!authCookie?.value) {
    return null
  }

  try {
    return JSON.parse(authCookie.value)
  } catch (error) {
    console.error("Failed to parse auth session:", error)
    return null
  }
}

export async function isAuthenticated() {
  const session = await getSession()
  return session?.isLoggedIn === true
}
