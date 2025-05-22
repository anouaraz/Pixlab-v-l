"use client"

import type React from "react"

import { useState, useRef } from "react"
import { Upload, X } from "lucide-react"

interface ImageUploadProps {
  onImageUploaded: (url: string) => void
  className?: string
}

export default function ImageUpload({ onImageUploaded, className = "" }: ImageUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [isUploading, setIsUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = () => {
    setIsDragging(false)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragging(false)

    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files)
    }
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files)
    }
  }

  const handleFiles = async (files: FileList) => {
    const file = files[0]
    if (!file) return

    // Check if file is an image
    if (!file.type.startsWith("image/")) {
      alert("Please upload an image file")
      return
    }

    setIsUploading(true)
    setUploadProgress(0)

    // Create a FormData object to send the file
    const formData = new FormData()
    formData.append("image", file)

    try {
      // This is a placeholder - in a real app, you would upload to your server
      // For demo purposes, we'll simulate an upload with a delay

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setUploadProgress((prev) => {
          const newProgress = prev + 10
          if (newProgress >= 100) {
            clearInterval(progressInterval)
            return 100
          }
          return newProgress
        })
      }, 200)

      // Simulate server delay
      await new Promise((resolve) => setTimeout(resolve, 2000))

      // In a real app, you would get the URL from your server response
      // For demo, we'll create an object URL
      const imageUrl = URL.createObjectURL(file)

      // Call the callback with the image URL
      onImageUploaded(imageUrl)

      // Clean up
      clearInterval(progressInterval)
      setUploadProgress(100)

      // Reset after a short delay
      setTimeout(() => {
        setIsUploading(false)
        setUploadProgress(0)
      }, 500)
    } catch (error) {
      console.error("Error uploading image:", error)
      setIsUploading(false)
      setUploadProgress(0)
      alert("Failed to upload image. Please try again.")
    }
  }

  return (
    <div className={`relative ${className}`}>
      <div
        className={`border-2 border-dashed rounded-lg p-6 text-center transition-colors ${
          isDragging ? "border-pink-500 bg-pink-500/10" : "border-pink-500/30 hover:border-pink-500/50"
        }`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input type="file" ref={fileInputRef} onChange={handleFileChange} className="hidden" accept="image/*" />

        <div className="flex flex-col items-center justify-center space-y-2">
          <Upload className="h-8 w-8 text-pink-400" />
          <p className="text-sm text-pink-300">
            {isDragging ? "Drop your image here" : "Drag & drop an image or click to browse"}
          </p>
          <p className="text-xs text-pink-300/70">Supports: JPG, PNG, GIF, WebP</p>
        </div>
      </div>

      {isUploading && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/70 rounded-lg">
          <div className="w-3/4 bg-gray-800 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-pink-500 h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${uploadProgress}%` }}
            ></div>
          </div>
          <button
            className="absolute top-2 right-2 text-white/70 hover:text-white"
            onClick={(e) => {
              e.stopPropagation()
              setIsUploading(false)
            }}
          >
            <X size={16} />
          </button>
        </div>
      )}
    </div>
  )
}
