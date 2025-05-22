"use client"

import { useState } from "react"
import axios from "axios"
import Link from "next/link"
import { ArrowLeft, X } from "lucide-react"
import UploadImageComponent from "@/components/Admin/UploadImageComponent"
import GalleryUploader from "@/components/Admin/GalleryUploader"

const AddNewProduct = () => {
  const [product, setProduct] = useState({
    name: "",
    description: "",
    imageUrl: "",
    videoUrl: "",
    type: "",
    packagePrice: "",
    includes: [],
    features: [],
    galleryImages: [],
  })

  const [newInclude, setNewInclude] = useState("")
  const [newFeature, setNewFeature] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    const { name, value } = e.target
    setProduct((prev) => ({ ...prev, [name]: value }))
  }

  const handleAddInclude = () => {
    if (newInclude.trim()) {
      setProduct((prev) => ({
        ...prev,
        includes: [...prev.includes, newInclude.trim()],
      }))
      setNewInclude("")
    }
  }

  const handleRemoveInclude = (index) => {
    setProduct((prev) => ({
      ...prev,
      includes: prev.includes.filter((_, i) => i !== index),
    }))
  }

  const handleAddFeature = () => {
    if (newFeature.trim()) {
      setProduct((prev) => ({
        ...prev,
        features: [...prev.features, newFeature.trim()],
      }))
      setNewFeature("")
    }
  }

  const handleRemoveFeature = (index) => {
    setProduct((prev) => ({
      ...prev,
      features: prev.features.filter((_, i) => i !== index),
    }))
  }

  // Function to handle main image URL update from UploadImageComponent
  const handleMainImageUpload = (url) => {
    console.log("Main image URL received:", url)
    setProduct((prev) => {
      const updated = { ...prev, imageUrl: url }
      console.log("Updated product state:", updated)
      return updated
    })
  }

  // Function to handle gallery image addition
  const handleGalleryImageAdded = (url) => {
    setProduct((prev) => ({
      ...prev,
      galleryImages: [...prev.galleryImages, url],
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError("")

    console.log("Submitting product:", product)

    // Detailed validation with specific error messages
    if (!product.name) {
      setError("Product name is required")
      return
    }

    if (!product.type) {
      setError("Product type is required")
      return
    }

    if (!product.packagePrice) {
      setError("Package price is required")
      return
    }

    if (!product.description) {
      setError("Description is required")
      return
    }

    if (!product.imageUrl) {
      setError("Please upload a main product image")
      console.log("Image URL is empty during validation")
      return
    }

    setSubmitting(true)

    try {
      // Convert arrays to JSON strings for PHP processing
      const formData = new FormData()
      formData.append("name", product.name)
      formData.append("description", product.description)
      formData.append("imageUrl", product.imageUrl)
      formData.append("videoUrl", product.videoUrl || "")
      formData.append("type", product.type)
      formData.append("packagePrice", product.packagePrice)
      formData.append("includes", JSON.stringify(product.includes))
      formData.append("features", JSON.stringify(product.features))
      formData.append("galleryImages", JSON.stringify(product.galleryImages))

      console.log("Sending form data to API:", {
        name: product.name,
        imageUrl: product.imageUrl,
        // other fields omitted for brevity
      })

      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_PATH}products.php`, formData)
      console.log("API response:", response.data)

      if (response.data.status === 1) {
        alert("Product created successfully!")
        window.location.href = "/admin/products"
      } else {
        setError("Failed to create product: " + (response.data.message || "Unknown error"))
      }
    } catch (error) {
      console.error("Error creating product:", error)
      setError("Error creating product: " + (error.message || "Please check console for details"))
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />

        <div className="relative px-6 py-20 max-w-7xl mx-auto">
          <Link
            href="/admin/products"
            className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-6 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to products
          </Link>

          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-6">
              Add New Product
            </h1>

            {error && (
              <div className="bg-red-500/20 border border-red-500 text-white px-4 py-3 rounded mb-6">{error}</div>
            )}

            <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10 p-6">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Left Column */}
                  <div className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-pink-300 mb-2">
                        Product Name
                      </label>
                      <input
                        type="text"
                        name="name"
                        id="name"
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter product name..."
                        onChange={handleChange}
                        value={product.name}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="type" className="block text-sm font-medium text-pink-300 mb-2">
                        Product Type
                      </label>
                      <input
                        type="text"
                        name="type"
                        id="type"
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter product type..."
                        onChange={handleChange}
                        value={product.type}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="packagePrice" className="block text-sm font-medium text-pink-300 mb-2">
                        Package Price
                      </label>
                      <input
                        type="text"
                        name="packagePrice"
                        id="packagePrice"
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter package price..."
                        onChange={handleChange}
                        value={product.packagePrice}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="description" className="block text-sm font-medium text-pink-300 mb-2">
                        Description
                      </label>
                      <textarea
                        name="description"
                        id="description"
                        rows={4}
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter product description..."
                        onChange={handleChange}
                        value={product.description}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="videoUrl" className="block text-sm font-medium text-pink-300 mb-2">
                        Video URL (optional)
                      </label>
                      <input
                        type="text"
                        name="videoUrl"
                        id="videoUrl"
                        className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        placeholder="Enter video URL..."
                        onChange={handleChange}
                        value={product.videoUrl}
                      />
                    </div>
                  </div>

                  {/* Right Column */}
                  <div className="space-y-6">
                    <div>
                      <label className="block text-sm font-medium text-pink-300 mb-2">Main Product Image</label>
                      <div className="mt-2 border-2 border-dashed border-pink-500/30 rounded-lg p-4">
                        <UploadImageComponent
                          onImageUploaded={handleMainImageUpload}
                          productName={product.name || "temp"}
                          isGallery={false}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-pink-300 mb-2">Gallery Images</label>
                      <GalleryUploader
                        productName={product.name || "temp"}
                        onGalleryImageAdded={handleGalleryImageAdded}
                        existingImages={product.galleryImages}
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-pink-300 mb-2">What's Included</label>
                      <div className="flex space-x-2 mb-2">
                        <input
                          type="text"
                          value={newInclude}
                          onChange={(e) => setNewInclude(e.target.value)}
                          className="flex-1 px-4 py-2 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                          placeholder="Add item..."
                        />
                        <button
                          type="button"
                          onClick={handleAddInclude}
                          className="px-4 py-2 bg-pink-600 rounded-lg text-white hover:bg-pink-700 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-2 mt-2">
                        {product.includes.map((item, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between bg-pink-900/20 px-3 py-2 rounded-lg"
                          >
                            <span>{item}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveInclude(index)}
                              className="text-pink-300 hover:text-pink-100"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-pink-300 mb-2">Features</label>
                      <div className="flex space-x-2 mb-2">
                        <input
                          type="text"
                          value={newFeature}
                          onChange={(e) => setNewFeature(e.target.value)}
                          className="flex-1 px-4 py-2 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                          placeholder="Add feature..."
                        />
                        <button
                          type="button"
                          onClick={handleAddFeature}
                          className="px-4 py-2 bg-pink-600 rounded-lg text-white hover:bg-pink-700 transition-colors"
                        >
                          Add
                        </button>
                      </div>
                      <div className="space-y-2 mt-2">
                        {product.features.map((feature, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between bg-pink-900/20 px-3 py-2 rounded-lg"
                          >
                            <span>{feature}</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveFeature(index)}
                              className="text-pink-300 hover:text-pink-100"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-8">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 disabled:opacity-50"
                  >
                    {submitting ? "Creating Product..." : "Create Product"}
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

export default AddNewProduct
