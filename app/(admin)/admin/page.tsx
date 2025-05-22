import { BarChart3, Users, FileText, TrendingUp } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

export default function AdminDashboardPage() {
  return (
    <div className="space-y-6 p-6">
      <div className="relative overflow-hidden rounded-xl p-6">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />
        <div className="relative">
          <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-2">
            Welcome to SelfieBox Admin
          </h1>
          <p className="text-pink-300 text-lg">Manage your users and posts from this dashboard</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Total Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">1,234</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+12% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Total Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">5,678</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <FileText className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+24% from last month</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">Active Users</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">892</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <Users className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+8% from last week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader className="pb-2">
            <CardTitle className="text-pink-300 text-sm font-medium">New Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <div className="text-2xl font-bold text-white">347</div>
              <div className="h-10 w-10 rounded-full bg-pink-500/10 flex items-center justify-center text-pink-400">
                <BarChart3 className="h-5 w-5" />
              </div>
            </div>
            <div className="text-xs text-pink-300/70 mt-2 flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              <span>+18% from last week</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="bg-black/40 border-pink-500/20 backdrop-blur-sm shadow-xl shadow-pink-900/10">
          <CardHeader>
            <CardTitle className="text-white">Recent Users</CardTitle>
            <CardDescription className="text-pink-300/70">Latest user registrations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-pink-500/10">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                    <span className="text-white font-medium">U{i}</span>
                  </div>
                  <div>
                    <div className="font-medium">User Name {i}</div>
                    <div className="text-sm text-pink-300/70">user{i}@example.com</div>
                  </div>
                </div>
              ))}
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
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4 p-2 rounded-lg hover:bg-pink-500/10">
                  <div className="h-10 w-10 rounded-lg bg-gradient-to-r from-pink-500 to-purple-600 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium">Post Title {i}</div>
                    <div className="text-sm text-pink-300/70">2 hours ago</div>
                  </div>
                </div>
              ))}
              <Link href="/admin/posts" className="block text-center text-sm text-pink-400 hover:text-pink-300 mt-2">
                View all posts →
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
