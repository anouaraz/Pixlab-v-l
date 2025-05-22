"use client"
import axios from "axios"
import React from "react"
import { X, Plus } from "lucide-react"

const GalleryUploader = ({ productName, onGalleryImageAdded, existingImages = [] }) => {
  const [loading, setLoading] = React.useState(false)
  const [galleryImages, setGalleryImages] = React.useState(existingImages)
  const fileInputRef = React.useRef(null)

  const handleFileUpload = (event) => {
    if (!event.target.files || event.target.files.length === 0) return

    setLoading(true)
    const file = event.target.files[0]
    const formData = new FormData()
    formData.append("file", file)
    formData.append("productName", productName || "temp")
    formData.append("isGallery", "true")

    axios
      .post(`${process.env.NEXT_PUBLIC_API_PATH}uploadedImage.php`, formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(({ data }) => {
        console.log("Gallery image uploaded:", data)
        if (data && data[0] && data[0].url) {
          const newImages = [...galleryImages, data[0].url]
          setGalleryImages(newImages)

          if (onGalleryImageAdded) {
            onGalleryImageAdded(data[0].url)
          }
        }
        setLoading(false)
        resetFile()
      })
      .catch((error) => {
        console.error("Gallery upload failed:", error)
        setLoading(false)
      })
  }

  const handleRemoveImage = (index) => {
    const newImages = galleryImages.filter((_, i) => i !== index)
    setGalleryImages(newImages)
  }

  function resetFile() {
    if (fileInputRef.current) {
      fileInputRef.current.value = null
    }
  }

  return (
    <div>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-2">
        {galleryImages.map((img, index) => (
          <div key={index} className="relative h-24 rounded-lg overflow-hidden">
            <img
              src={img || "/placeholder.svg"}
              alt={`Gallery image ${index + 1}`}
              className="w-full h-full object-cover"
            />
            <button
              type="button"
              onClick={() => handleRemoveImage(index)}
              className="absolute top-1 right-1 p-1 bg-red-500/80 text-white rounded-full"
            >
              <X size={12} />
            </button>
          </div>
        ))}
        <div
          onClick={() => fileInputRef.current?.click()}
          className="h-24 border-2 border-dashed border-pink-500/30 rounded-lg flex flex-col items-center justify-center cursor-pointer hover:border-pink-500/50 transition-colors"
        >
          {loading ? (
            <div className="animate-pulse flex space-x-2">
              <div className="h-2 w-2 bg-pink-400 rounded-full"></div>
              <div className="h-2 w-2 bg-pink-400 rounded-full"></div>
              <div className="h-2 w-2 bg-pink-400 rounded-full"></div>
            </div>
          ) : (
            <Plus className="h-6 w-6 text-pink-500/50" />
          )}
        </div>
        <input type="file" ref={fileInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
      </div>
    </div>
  )
}

export default GalleryUploader
