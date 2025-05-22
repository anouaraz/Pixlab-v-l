"use client"

import axios from "axios"
import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { ExternalLink, Pencil, Trash2 } from "lucide-react"
import { format } from "date-fns"

// Post interface matching your database columns
interface Post {
  id: number
  title: string
  excerpt: string
  content: string
  img: string
  date: string
  tags: string
  url: string
}

export default function ListPost() {
  const [posts, setPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    getPosts()
  }, [])

  function getPosts() {
    setIsLoading(true)
    axios
      .get("http://localhost/devproject/nexjsphpmysql/api2/")
      .then((response) => {
        setPosts(response.data)
        setIsLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching posts:", error)
        setIsLoading(false)
      })
  }

  const deletePost = (id: number) => {
    axios
      .delete(`http://localhost/devproject/nexjsphpmysql/api2/${id}/delete`)
      .then(() => {
        getPosts()
      })
      .catch((error) => {
        console.error("Error deleting post:", error)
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
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Image</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Title</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Excerpt</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Date</th>
            <th className="py-4 px-6 text-left text-pink-300 font-medium">Tags</th>
            <th className="py-4 px-6 text-center text-pink-300 font-medium">Actions</th>
          </tr>
        </thead>
        <tbody>
          {posts.length === 0 ? (
            <tr>
              <td colSpan={7} className="py-8 text-center text-gray-400">
                No posts found. Add a new post to get started.
              </td>
            </tr>
          ) : (
            posts.map((post, key) => (
              <tr key={key} className="border-b border-pink-500/10 hover:bg-pink-950/30 transition-colors">
                <td className="py-4 px-6 text-gray-300">{post.id}</td>
                <td className="py-4 px-6">
                  {post.img && (
                    <div className="relative w-16 h-16 rounded-md overflow-hidden">
                      <Image src={post.img || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
                    </div>
                  )}
                </td>
                <td className="py-4 px-6 text-white font-medium">{post.title}</td>
                <td className="py-4 px-6 text-gray-300">
                  {post.excerpt && post.excerpt.length > 60 ? `${post.excerpt.substring(0, 60)}...` : post.excerpt}
                </td>
                <td className="py-4 px-6 text-gray-300">
                  {post.date ? format(new Date(post.date), "MMM d, yyyy") : ""}
                </td>
                <td className="py-4 px-6">
                  <div className="flex flex-wrap gap-1">
                    {post.tags &&
                      post.tags.split(",").map((tag, index) => (
                        <span key={index} className="px-2 py-1 bg-pink-900/20 text-pink-300 rounded-full text-xs">
                          {tag.trim()}
                        </span>
                      ))}
                  </div>
                </td>
                <td className="py-4 px-6">
                  <div className="flex justify-center gap-2">
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-pink-950/50 hover:bg-pink-900 text-pink-300 rounded-lg transition-colors"
                      title="View"
                    >
                      <ExternalLink size={18} />
                    </a>
                    <Link
                      href={`/admin/posts/edit/${post.id}/`}
                      className="p-2 bg-purple-950/50 hover:bg-purple-900 text-purple-300 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </Link>
                    <button
                      onClick={() => deletePost(post.id)}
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
