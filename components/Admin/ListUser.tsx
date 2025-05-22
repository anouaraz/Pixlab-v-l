"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import Link from "next/link"
import { Eye, Pencil, Trash2 } from "lucide-react"

// Updated User interface to include password
interface User {
  id: number
  name: string
  email: string
  mobile: string
  password: string
}

export default function ListUser() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getUsers()
  }, [])

  function getUsers() {
    setIsLoading(true)
    axios
      .get("http://localhost/devproject/nexjsphpmysql/api/")
      .then((response) => {
        setUsers(response.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching users:", error)
        setIsLoading(false)
      })
  }

  const deleteUser = (id: number) => {
    axios
      .delete(`http://localhost/devproject/nexjsphpmysql/api/${id}/delete`)
      .then(() => {
        getUsers()
      })
      .catch((error) => {
        console.error("Error deleting user:", error)
      })
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-40">
        <div className="animate-pulse flex space-x-2">
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
          <div className="h-3 w-3 bg-pink-400 rounded-full"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead>
          <tr className="border-b border-pink-500/20">
            <th className="py-4 px-6 text-left text-pink-300 font-medium">#</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Name</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Email</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Mobile</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Password</th>
            <th className="py-4 px-6 text-center text-pink-300 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={6} className="py-8 text-center text-gray-400">
                No users found. Add a new user to get started.
              </td>
            </tr>
          ) : (
            users.map((user, key) => (
              <tr
                key={key}
                className="border-b border-pink-500/10 hover:bg-pink-950/30 transition-colors"
              >
                <td className="py-4 px-6 text-gray-300">{user.id}</td>
                <td className="py-4 px-6 text-white font-medium">{user.name}</td>
                <td className="py-4 px-6 text-gray-300">{user.email}</td>
                <td className="py-4 px-6 text-gray-300">{user.mobile}</td>
                <td className="py-4 px-6 text-gray-300">{user.password}</td>
                <td className="py-4 px-6">
                  <div className="flex justify-center gap-2">
                    <Link
                      href={`/admin/users/view/${user.id}`}
                      className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-colors"
                      title="View"
                    >
                      <Eye size={18} />
                    </Link>
                    <Link
                      href={`/admin/users/edit/${user.id}/`}
                      className="p-2 bg-purple-950/50 hover:bg-purple-900 text-purple-300 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </Link>
                    <button
                      onClick={() => deleteUser(user.id)}
                      className="p-2 bg-red-950/50 hover:bg-red-900 text-red-300 rounded-lg transition-colors"
                      title="Delete"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}
