"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { Sora } from "next/font/google"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { LayoutDashboard, Users, FileText, LogOut, User } from "lucide-react"

import "../globals.css"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarTrigger,
} from "@/components/Admin/ui/sidebar"
import { Button } from "@/components/ui/button"

const font = Sora({
  weight: ["100", "200", "300", "400", "500", "600", "700", "800"],
  subsets: ["latin"],
})

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const [user, setUser] = useState<{ name: string } | null>(null)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
    // Get user info from localStorage in client component
    const authSession = localStorage.getItem("auth_session")
    if (authSession) {
      try {
        setUser(JSON.parse(authSession))
      } catch (e) {
        console.error("Failed to parse auth session", e)
      }
    }
  }, [])

  // Only render the full UI after mounting to avoid hydration issues
  if (!isMounted) {
    return null
  }

  return (
    <html lang="en">
      <body className={`${font.className} h-screen bg-black text-white antialiased overflow-hidden`}>
        <SidebarProvider>
          <div className="flex h-screen overflow-hidden">
            <Sidebar className="border-r border-pink-500/20 bg-black/95" collapsible="icon">
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-pink-700">
                    <span className="font-bold text-white">SB</span>
                  </div>
                  <span className="text-xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent group-data-[collapsible=icon]:hidden">
                    SelfieBox
                  </span>
                </div>
              </SidebarHeader>

              <SidebarContent>
                {user && (
                  <div className="px-4 py-2 mb-4">
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-pink-500/10">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-pink-500/20 text-pink-300">
                        <User className="h-4 w-4" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-medium text-white">{user.name}</span>
                        <span className="text-xs text-pink-300/70">Admin</span>
                      </div>
                    </div>
                  </div>
                )}

                <SidebarMenu>
                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin"}
                      tooltip="Dashboard"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin">
                        <LayoutDashboard className="h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/users"}
                      tooltip="Users"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/users">
                        <Users className="h-4 w-4" />
                        <span>Users</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>

                  <SidebarMenuItem>
                    <SidebarMenuButton
                      asChild
                      isActive={pathname === "/admin/posts"}
                      tooltip="Posts"
                      className="hover:bg-pink-500/20 hover:text-white data-[active=true]:bg-pink-500/30 data-[active=true]:text-white"
                    >
                      <Link href="/admin/posts">
                        <FileText className="h-4 w-4" />
                        <span>Posts</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                </SidebarMenu>
              </SidebarContent>

              <SidebarFooter className="p-4">
                <Button
                  variant="ghost"
                  className="w-full justify-start text-pink-300 hover:text-white hover:bg-pink-500/20 group-data-[collapsible=icon]:justify-center"
                  onClick={() => {
                    localStorage.removeItem("auth_session")
                    window.location.href = "/login"
                  }}
                >
                  <LogOut className="mr-2 h-4 w-4 group-data-[collapsible=icon]:mr-0" />
                  <span className="group-data-[collapsible=icon]:hidden">Logout</span>
                </Button>
              </SidebarFooter>
            </Sidebar>

            <div className="flex flex-col flex-1 h-screen overflow-hidden">
              <header className="h-16 border-b border-pink-500/20 backdrop-blur-sm sticky top-0 z-10 flex items-center px-4 shrink-0">
                <SidebarTrigger className="mr-4 text-pink-300 hover:text-pink-400" />
                <div className="flex-1">
                  <h1 className="text-xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent">
                    Admin Dashboard
                  </h1>
                </div>
              </header>

              <main className="flex-1 overflow-y-auto">{children}</main>
            </div>
          </div>
        </SidebarProvider>
      </body>
    </html>
  )
}
