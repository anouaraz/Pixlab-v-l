"use client"

import { useState, useEffect } from "react"
import axios from "axios"
import { useParams } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Loader2 } from "lucide-react"

// Updated User interface to include password
interface User {
  id: number
  name: string
  email: string
  mobile: string
  password: string
}

export default function ViewUser() {
  const { id } = useParams()

  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState<boolean>(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetchUser()
  }, [id])

  const fetchUser = async () => {
    try {
      setLoading(true)
      setError(null)
      const result = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${id}`)
      setUser(result.data)
    } catch (err) {
      console.error("Error fetching user:", err)
      setError("Failed to load user data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />

        <div className="relative px-6 py-20 max-w-7xl mx-auto">
          <Link href="/admin/users" className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-6 transition-colors">
            <ArrowLeft size={16} className="mr-2" /> Back to users
          </Link>

          <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-6">
            User Details
          </h1>

          <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10">
            {loading ? (
              <div className="flex justify-center items-center h-60">
                <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
              </div>
            ) : error ? (
              <div className="p-8 text-center">
                <p className="text-red-400">{error}</p>
                <button
                  onClick={fetchUser}
                  className="mt-4 px-4 py-2 bg-pink-800/50 hover:bg-pink-700/50 rounded-lg transition-colors"
                >
                  Try Again
                </button>
              </div>
            ) : user ? (
              <div className="divide-y divide-pink-500/10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                  <div>
                    <h2 className="text-lg font-medium text-pink-300 mb-1">User ID</h2>
                    <p className="text-white text-xl">{user.id}</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-pink-300 mb-1">Full Name</h2>
                    <p className="text-white text-xl">{user.name}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                  <div>
                    <h2 className="text-lg font-medium text-pink-300 mb-1">Email Address</h2>
                    <p className="text-white">{user.email}</p>
                  </div>
                  <div>
                    <h2 className="text-lg font-medium text-pink-300 mb-1">Mobile Number</h2>
                    <p className="text-white">{user.mobile}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-6">
                  <div>
                    <h2 className="text-lg font-medium text-pink-300 mb-1">Password</h2>
                    <p className="text-white">{user.password}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="p-8 text-center">
                <p className="text-gray-400">No user data found</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
