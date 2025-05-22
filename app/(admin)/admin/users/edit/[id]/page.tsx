"use client"

import { useState, useEffect, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import { useParams, useRouter } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, Loader2, Save } from "lucide-react"

interface UserData {
  id?: number | string
  name: string
  email: string
  mobile: string
  password: string
  [key: string]: string | number | undefined
}

export default function EditUser() {
  const [inputs, setInputs] = useState<UserData>({
    name: "",
    email: "",
    mobile: "",
    password: "",
  })

  const [loading, setLoading] = useState<boolean>(true)
  const [saving, setSaving] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)

  const { id } = useParams()
  const router = useRouter()

  useEffect(() => {
    getUser()
  }, [id])

  async function getUser() {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(`http://localhost/devproject/nexjsphpmysql/api/${id}`)
      setInputs(response.data)
    } catch (err) {
      console.error("Error fetching user:", err)
      setError("Failed to load user data. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name
    const value = event.target.value
    setInputs((values) => ({ ...values, [name]: value }))
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    try {
      setSaving(true)
      await axios.put(`http://localhost/devproject/nexjsphpmysql/api/${id}/edit`, inputs)
      router.push("/admin/users")
    } catch (err) {
      console.error("Error updating user:", err)
      setError("Failed to update user. Please try again.")
      setSaving(false)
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

          <div className="max-w-md mx-auto">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-6">
              Edit User
            </h1>

            <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10 p-6">
              {loading ? (
                <div className="flex justify-center items-center h-60">
                  <Loader2 className="h-8 w-8 text-pink-500 animate-spin" />
                </div>
              ) : error ? (
                <div className="p-8 text-center">
                  <p className="text-red-400">{error}</p>
                  <button
                    onClick={getUser}
                    className="mt-4 px-4 py-2 bg-pink-800/50 hover:bg-pink-700/50 rounded-lg transition-colors"
                  >
                    Try Again
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg opacity-75 blur group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
                    <div className="relative px-6 py-4 bg-black rounded-lg">
                      <label className="block text-sm font-medium text-pink-300 mb-1">User ID</label>
                      <div className="text-gray-300 font-mono">{id}</div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-pink-300 mb-2">Full Name</label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={inputs.name || ""}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter full name"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-pink-300 mb-2">Email Address</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={inputs.email || ""}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter email address"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="mobile" className="block text-sm font-medium text-pink-300 mb-2">Mobile Number</label>
                      <input
                        type="text"
                        id="mobile"
                        name="mobile"
                        value={inputs.mobile || ""}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter mobile number"
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-medium text-pink-300 mb-2">Password</label>
                      <input
                        type="text"
                        id="password"
                        name="password"
                        value={inputs.password || ""}
                        onChange={handleChange}
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter password"
                        required
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="submit"
                      disabled={saving}
                      className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 flex items-center gap-2 disabled:opacity-70"
                    >
                      {saving ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          Saving...
                        </>
                      ) : (
                        <>
                          <Save className="h-4 w-4" />
                          Update User
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
