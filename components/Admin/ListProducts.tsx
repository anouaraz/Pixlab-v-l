"use client"

import { useEffect, useState } from "react"
import axios from "axios"
import { Trash2, Edit, Eye } from "lucide-react"
import Link from "next/link"
import Image from "next/image"

// Define the Product interface
export interface Product {
  id: string
  name: string
  description: string
  imageUrl: string
  videoUrl?: string
  type: string
  packagePrice: string
  includes: string[]
  features: string[]
  galleryImages: string[]
}

export default function ListProducts() {
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getProducts()
  }, [])

  function getProducts() {
    setLoading(true)
    axios
      .get("http://localhost/devproject/nexjsphpmysql/products.php")
      .then((response) => {
        // Parse JSON strings back to arrays
        const parsedProducts = response.data.map((product: any) => ({
          ...product,
          includes: typeof product.includes === "string" ? JSON.parse(product.includes) : product.includes,
          features: typeof product.features === "string" ? JSON.parse(product.features) : product.features,
          galleryImages:
            typeof product.galleryImages === "string" ? JSON.parse(product.galleryImages) : product.galleryImages,
        }))
        setProducts(parsedProducts)
        setLoading(false)
      })
      .catch((error) => {
        console.error("Error fetching products:", error)
        setLoading(false)
      })
  }

  const deleteProduct = (id: string) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      axios
        .delete(`http://localhost/devproject/nexjsphpmysql/products.php/${id}`)
        .then((response) => {
          console.log(response.data)
          getProducts()
        })
        .catch((error) => {
          console.error("Error deleting product:", error)
        })
    }
  }

  if (loading) {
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
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-pink-900/30 text-left">
            <th className="p-4 font-medium text-pink-300">Image</th>
            <th className="p-4 font-medium text-pink-300">Name</th>
            <th className="p-4 font-medium text-pink-300">Type</th>
            <th className="p-4 font-medium text-pink-300">Price</th>
            <th className="p-4 font-medium text-pink-300">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-pink-800/20">
          {products.length > 0 ? (
            products.map((product) => (
              <tr key={product.id} className="hover:bg-pink-900/10">
                <td className="p-4">
                  {product.imageUrl ? (
                    <div className="relative w-16 h-16 rounded-md overflow-hidden">
                      <Image
                        src={product.imageUrl || "/placeholder.svg"}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div className="w-16 h-16 bg-pink-900/20 rounded-md flex items-center justify-center">
                      <span className="text-pink-300 text-xs">No image</span>
                    </div>
                  )}
                </td>
                <td className="p-4 font-medium">{product.name}</td>
                <td className="p-4 text-pink-300">{product.type}</td>
                <td className="p-4">{product.packagePrice}</td>
                <td className="p-4">
                  <div className="flex space-x-2">
                    <Link
                      href={`/admin/products/view/${product.id}`}
                      className="p-2 bg-blue-500/20 text-blue-400 rounded-full hover:bg-blue-500/30 transition-colors"
                    >
                      <Eye size={16} />
                    </Link>
                    <Link
                      href={`/admin/products/edit/${product.id}`}
                      className="p-2 bg-amber-500/20 text-amber-400 rounded-full hover:bg-amber-500/30 transition-colors"
                    >
                      <Edit size={16} />
                    </Link>
                    <button
                      onClick={() => deleteProduct(product.id)}
                      className="p-2 bg-red-500/20 text-red-400 rounded-full hover:bg-red-500/30 transition-colors"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={5} className="p-4 text-center text-pink-300">
                No products found. Add your first product!
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}
