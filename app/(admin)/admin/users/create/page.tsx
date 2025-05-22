"use client"

import { useState, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

// Define the interface for our form inputs
interface FormInputs {
  name: string
  email: string
  mobile: string
  [key: string]: string // Index signature to allow dynamic property access
}

const Addnewuser = () => {
  // Initialize with an object that matches our interface, not an empty array
  const [inputs, setInputs] = useState<FormInputs>({
    name: "",
    email: "",
    mobile: "",
  })

  // Properly type the event parameter
  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const name = event.target.name
    const value = event.target.value
    setInputs((values) => ({ ...values, [name]: value }))
  }

  // Properly type the event parameter
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    axios
      .post("http://localhost/devproject/nexjsphpmysql/api/", inputs)
      .then((response) => {
        console.log(response)
        window.location.href = "/admin/users"
      })
      .catch((error) => {
        console.error("Error adding user:", error)
      })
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
              Add New User
            </h1>

            <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10 p-6">
              <form onSubmit={handleSubmit}>
                <div className="mb-5">
                  <label htmlFor="name" className="block text-sm font-medium text-pink-300 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                    placeholder="Enter name..."
                    onChange={handleChange}
                    value={inputs.name}
                    required
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="email" className="block text-sm font-medium text-pink-300 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                    placeholder="Enter email..."
                    onChange={handleChange}
                    value={inputs.email}
                    required
                  />
                </div>
                <div className="mb-5">
                  <label htmlFor="mobile" className="block text-sm font-medium text-pink-300 mb-2">
                    Mobile
                  </label>
                  <input
                    type="text"
                    name="mobile"
                    id="mobile"
                    className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                    placeholder="Enter mobile number..."
                    onChange={handleChange}
                    value={inputs.mobile}
                    required
                  />
                </div>
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300"
                  >
                    Add New User
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Addnewuser
