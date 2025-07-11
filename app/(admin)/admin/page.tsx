"use client"

import { useState, useEffect } from "react"
import { Users, FileText, TrendingUp, Shield, PenTool, Clock } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

interface User {
  id: number
  name: string
  email: string
  mobile: string
  role?: string
  created_at?: string
}

interface Post {
  id: number
  title: string
  author: string
  created_at: string
  updated_at: string
}

interface DashboardStats {
  totalUsers: number
  totalPosts: number
  adminUsers: number
  writerUsers: number
  recentUsers: User[]
  recentPosts: Post[]
  thisWeekUsers: number
  thisWeekPosts: number
}

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats>({
    totalUsers: 0,
    totalPosts: 0,
    adminUsers: 0,
    writerUsers: 0,
    recentUsers: [],
    recentPosts: [],
    thisWeekUsers: 0,
    thisWeekPosts: 0,
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetchDashboardData()
  }, [])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)

      // Fetch users data
      const usersResponse = await fetch("http://localhost/devproject/nexjsphpmysql/api/")
      const users: User[] = await usersResponse.json()

      // Fetch posts data
      const postsResponse = await fetch("http://localhost/devproject/nexjsphpmysql/api2/")
      const posts: Post[] = await postsResponse.json()

      // Calculate stats
      const now = new Date()
      const oneWeekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)

      const adminUsers = users.filter((user) => user.role === "admin").length
      const writerUsers = users.filter((user) => user.role === "writer").length

      // Filter recent data (last week)
      const thisWeekUsers = users.filter((user) => {
        if (!user.created_at) return false
        return new Date(user.created_at) >= oneWeekAgo
      }).length

      const thisWeekPosts = posts.filter((post) => {
        return new Date(post.created_at) >= oneWeekAgo
      }).length

      // Get recent users and posts (last 5)
      const recentUsers = users
        .sort((a, b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime())
        .slice(0, 5)

      const recentPosts = posts
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime())
        .slice(0, 5)

      setStats({
        totalUsers: users.length,
        totalPosts: posts.length,
        adminUsers,
        writerUsers,
        recentUsers,
        recentPosts,
        thisWeekUsers,
        thisWeekPosts,
      })
    } catch (error) {
      console.error("Failed to fetch dashboard data:", error)
    } finally {
      setLoading(false)
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getGrowthPercentage = (current: number, total: number) => {
    if (total === 0) return 0
    return Math.round((current / total) * 100)
  }

  const getUserInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2)
  }

  const getRoleColor = (role?: string) => {
    switch (role) {
      case "admin":
        return "from-pink-500 to-purple-600"
      case "writer":
        return "from-blue-500 to-cyan-600"
      default:
        return "from-gray-500 to-gray-600"
    }
  }

  if (loading) {
    return (
      <div className="h-full w-full flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-pink-400/30 border-t-pink-400 rounded-full animate-spin mx-auto mb-4"></div>
          <span className="text-pink-300 font-medium">Loading dashboard...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full w-full space-y-6 p-6">
      <div className="relative overflow-hidden rounded-xl p-6 w-full">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />
        <div className="relative">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-2">
            Welcome to SelfieBox Admin
          </h1>
          <p className="text-pink-300 text-lg">
            Manage your {stats.totalUsers} users and {stats.totalPosts} posts from this dashboard
          </p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 w-full">
        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">{stats.totalUsers.toLocaleString()}</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+{getGrowthPercentage(stats.thisWeekUsers, stats.totalUsers)}% this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Total Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">{stats.totalPosts.toLocaleString()}</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <FileText className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+{getGrowthPercentage(stats.thisWeekPosts, stats.totalPosts)}% this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Admin Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">{stats.adminUsers}</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Shield className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <span>{Math.round((stats.adminUsers / stats.totalUsers) * 100)}% of total users</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Writers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">{stats.writerUsers}</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <PenTool className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <span>{Math.round((stats.writerUsers / stats.totalUsers) * 100)}% of total users</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2 w-full">
        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader>
            <CardTitle className="text-white">Recent Users</CardTitle>
            <CardDescription className="text-pink-300/70">Latest user registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentUsers.length > 0 ? (
                stats.recentUsers.map((user) => (
                  <div key={user.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-pink-500/10">
                    <div
                      className={`h-10 w-10 rounded-full bg-gradient-to-r ${getRoleColor(user.role)} flex items-center justify-center`}
                    >
                      <span className="text-white font-medium text-sm">{getUserInitials(user.name)}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white">{user.name}</div>
                      <div className="text-sm text-pink-300/70">{user.email}</div>
                    </div>
                    <div className="text-right">
                      {user.role && (
                        <span
                          className={`px-2 py-1 rounded-full text-xs font-medium ${
                            user.role === "admin"
                              ? "bg-pink-500/20 text-pink-300 border border-pink-500/30"
                              : "bg-blue-500/20 text-blue-300 border border-blue-500/30"
                          }`}
                        >
                          {user.role}
                        </span>
                      )}
                      {user.created_at && (
                        <div className="text-xs text-pink-300/50 mt-1">{formatDate(user.created_at)}</div>
                      )}
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-pink-300/70">No recent users</div>
              )}
              <Link href="/admin/users" className="block text-center text-sm text-pink-400 hover:text-pink-300 mt-2">
                View all users →
              </Link>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader>
            <CardTitle className="text-white">Recent Posts</CardTitle>
            <CardDescription className="text-pink-300/70">Latest content uploads</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {stats.recentPosts.length > 0 ? (
                stats.recentPosts.map((post) => (
                  <div key={post.id} className="flex items-center gap-4 p-2 rounded-lg hover:bg-pink-500/10">
                    <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                      <FileText className="h-5 w-5 text-white" />
                    </div>
                    <div className="flex-1">
                      <div className="font-medium text-white line-clamp-1">
                        {post.title.length > 30 ? `${post.title.substring(0, 30)}...` : post.title}
                      </div>
                      <div className="text-sm text-pink-300/70">by {post.author}</div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-pink-300/50 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(post.created_at)}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-4 text-pink-300/70">No recent posts</div>
              )}
              <Link href="/admin/posts" className="block text-center text-sm text-pink-400 hover:text-pink-300 mt-2">
                View all posts →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Stats Row */}
      <div className="grid gap-6 md:grid-cols-3 w-full">
        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">This Week</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">New Users</span>
                <span className="text-lg font-bold text-white">{stats.thisWeekUsers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">New Posts</span>
                <span className="text-lg font-bold text-white">{stats.thisWeekPosts}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">User Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">Admins</span>
                <span className="text-lg font-bold text-pink-400">{stats.adminUsers}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">Writers</span>
                <span className="text-lg font-bold text-blue-400">{stats.writerUsers}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Platform Health</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">Posts per User</span>
                <span className="text-lg font-bold text-white">
                  {stats.totalUsers > 0 ? (stats.totalPosts / stats.totalUsers).toFixed(1) : "0"}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-pink-300/70">Active Writers</span>
                <span className="text-lg font-bold text-green-400">
                  {Math.round((stats.writerUsers / Math.max(stats.totalUsers, 1)) * 100)}%
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
