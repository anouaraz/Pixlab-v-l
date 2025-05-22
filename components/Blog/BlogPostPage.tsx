"use client"
import { useState, useEffect, useRef } from "react"
import type React from "react"

import Image from "next/image"
import Link from "next/link"
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion"
import { createPortal } from "react-dom"
import {
  ArrowLeft,
  Calendar,
  Tag,
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Copy,
  Heart,
  MessageCircle,
  Sparkles,
  Camera,
  CheckCircle,
  Aperture,
  Zap,
  ImagePlusIcon as PolaroidIcon,
  Film,
  Popcorn,
  Smile,
  ChevronRight,
  ChevronLeft,
  Maximize2,
  X,
  Download,
  Share2,
  Lightbulb,
  Scissors,
  Printer,
  ImageIcon,
} from "lucide-react"
import { posts } from "@/constant/posts"

interface Post {
  id: number
  img: string
  url: string
  label: string
  tags: string[]
  date: string
  excerpt: string
  content: string
  metaTitle?: string
  metaDescription?: string
  images?: { src: string; alt: string; caption?: string }[]
}

interface BlogPostPageProps {
  post: Post
}

// Creative Photobooth Strip Image component
const PhotoboothStripImage = ({ src, alt, caption }: { src: string; alt: string; caption?: string }) => {
  const [isHovered, setIsHovered] = useState(false)
  const [isLoaded, setIsLoaded] = useState(false)
  const [flashActive, setFlashActive] = useState(false)

  // Trigger flash effect when image is first loaded
  useEffect(() => {
    if (isLoaded) {
      setFlashActive(true)
      const timer = setTimeout(() => setFlashActive(false), 600)
      return () => clearTimeout(timer)
    }
  }, [isLoaded])

  // Photobooth-themed icons with their positions and animations
  const photoboothIcons = [
    {
      icon: Camera,
      position: "top-0 left-0 -translate-x-1/2 -translate-y-1/2",
      animation: {
        rotate: isHovered ? [0, -10, 10, 0] : 0,
        scale: isHovered ? [1, 1.1, 1] : 1,
      },
      color: "bg-amber-500 text-white",
      size: "w-12 h-12",
    },
    {
      icon: Lightbulb,
      position: "top-0 right-0 translate-x-1/2 -translate-y-1/2",
      animation: {
        opacity: isHovered ? [0.7, 1, 0.7] : 0.7,
        scale: isHovered ? [1, 1.2, 1] : 1,
      },
      color: "bg-amber-400 text-white",
      size: "w-10 h-10",
    },
    {
      icon: Film,
      position: "bottom-0 left-0 -translate-x-1/2 translate-y-1/2",
      animation: {
        rotate: isHovered ? [0, 15, 0, -15, 0] : 0,
      },
      color: "bg-amber-600 text-white",
      size: "w-11 h-11",
    },
    {
      icon: Scissors,
      position: "bottom-0 right-0 translate-x-1/2 translate-y-1/2",
      animation: {
        rotate: isHovered ? [0, 15, 30, 15, 0] : 0,
      },
      color: "bg-amber-500 text-white",
      size: "w-10 h-10",
    },
    {
      icon: Printer,
      position: "top-1/2 left-0 -translate-x-1/2 -translate-y-1/2",
      animation: {
        x: isHovered ? [-5, 0, -5] : -5,
      },
      color: "bg-amber-400 text-white",
      size: "w-9 h-9",
    },
    {
      icon: PolaroidIcon,
      position: "top-1/2 right-0 translate-x-1/2 -translate-y-1/2",
      animation: {
        x: isHovered ? [5, 0, 5] : 5,
      },
      color: "bg-amber-600 text-white",
      size: "w-9 h-9",
    },
  ]

  return (
    <motion.div
      className="not-prose relative my-24 mx-auto max-w-2xl"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true, margin: "-100px" }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      {/* Photobooth strip frame */}
      <div className="relative mx-auto">
        {/* Pink photobooth icons */}
        {photoboothIcons.map((iconInfo, index) => (
          <motion.div
            key={index}
            className={`absolute z-30 ${iconInfo.position}`}
            initial={{ opacity: 0.7 }}
            animate={{
              opacity: iconInfo.animation.opacity || (isHovered ? 1 : 0.7),
              rotate: iconInfo.animation.rotate || 0,
              scale: iconInfo.animation.scale || 1,
              x: iconInfo.animation.x || 0,
            }}
            transition={{
              duration: 0.8,
              repeat: isHovered ? Number.POSITIVE_INFINITY : 0,
              repeatType: "reverse",
            }}
          >
            <motion.div
              className={`${iconInfo.size} rounded-full ${iconInfo.color} flex items-center justify-center shadow-lg shadow-amber-500/20`}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
            >
              <iconInfo.icon className="w-1/2 h-1/2" />
            </motion.div>
          </motion.div>
        ))}

        {/* Photobooth strip container */}
        <motion.div
          className="relative bg-white p-3 rounded-lg shadow-xl shadow-amber-500/20 mx-auto max-w-md"
          initial={{ y: 20 }}
          animate={{ y: isHovered ? 0 : 10 }}
          transition={{ duration: 0.5 }}
        >
          {/* Photobooth header */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-600 text-white py-2 px-4 rounded-t-md flex items-center justify-between mb-3">
            <span className="text-sm font-medium flex items-center gap-1.5">
              <Camera className="w-4 h-4" />
              Photobooth
            </span>
            <span className="text-xs opacity-80">
              #
              {Math.floor(Math.random() * 10000)
                .toString()
                .padStart(4, "0")}
            </span>
          </div>

          {/* Image strip with decorative holes */}
          <div className="relative">
            {/* Decorative film strip holes */}
            <div className="absolute left-2 top-0 bottom-0 w-6 flex flex-col justify-between py-2 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full border-2 border-amber-200 bg-amber-100"></div>
              ))}
            </div>
            <div className="absolute right-2 top-0 bottom-0 w-6 flex flex-col justify-between py-2 pointer-events-none">
              {[...Array(8)].map((_, i) => (
                <div key={i} className="w-4 h-4 rounded-full border-2 border-amber-200 bg-amber-100"></div>
              ))}
            </div>

            {/* Main image */}
            <div className="relative mx-10 aspect-[3/4] overflow-hidden rounded-md">
              <Image
                src={src || "/placeholder.svg"}
                alt={alt}
                fill
                className={`object-cover transition-all duration-700 ${isHovered ? "scale-105" : ""}`}
                onLoadingComplete={() => setIsLoaded(true)}
              />

              {/* Flash effect */}
              <AnimatePresence>
                {flashActive && (
                  <motion.div
                    className="absolute inset-0 bg-white"
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.6 }}
                  />
                )}
              </AnimatePresence>

              {/* Overlay on hover */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 0.7 : 0 }}
                transition={{ duration: 0.3 }}
              />

              {/* Caption */}
              {caption && (
                <motion.div
                  className="absolute bottom-0 left-0 right-0 p-4"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-white text-center text-sm">{caption}</p>
                </motion.div>
              )}

              {/* View button */}
              <motion.div
                className="absolute inset-0 flex items-center justify-center"
                initial={{ opacity: 0 }}
                animate={{ opacity: isHovered ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="w-12 h-12 rounded-full bg-amber-500/80 backdrop-blur-sm flex items-center justify-center text-white"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Maximize2 className="w-6 h-6" />
                </motion.div>
              </motion.div>

              {/* Photobooth watermark */}
              <div className="absolute top-3 right-3 bg-white/20 backdrop-blur-sm px-2 py-1 rounded text-white text-xs flex items-center gap-1">
                <Camera className="w-3 h-3" />
                <span>Photobooth</span>
              </div>
            </div>
          </div>

          {/* Image info footer */}
          <div className="mt-3 px-2 flex items-center justify-between">
            <div className="text-amber-600 text-xs font-medium">{new Date().toLocaleDateString()}</div>
            <div className="text-amber-600 text-xs flex items-center gap-1">
              <Heart className="w-3 h-3" />
              <span>Photobooth Memories</span>
            </div>
          </div>
        </motion.div>

        {/* Image title with creative styling */}
        <motion.div
          className="mt-6 text-center"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-500/10 to-orange-600/10 px-4 py-2 rounded-full">
            <div className="w-6 h-6 rounded-full bg-amber-500 flex items-center justify-center text-white">
              <ImageIcon className="w-3 h-3" />
            </div>
            <p className="text-white/90 text-sm font-medium">{alt}</p>
          </div>
        </motion.div>

        {/* Interactive buttons */}
        <motion.div
          className="mt-4 flex items-center justify-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <motion.button
            className="px-3 py-1.5 bg-amber-500 text-white rounded-full text-xs flex items-center gap-1.5 shadow-md shadow-amber-500/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Download className="w-3 h-3" />
            Save
          </motion.button>
          <motion.button
            className="px-3 py-1.5 bg-amber-600 text-white rounded-full text-xs flex items-center gap-1.5 shadow-md shadow-amber-600/20"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Share2 className="w-3 h-3" />
            Share
          </motion.button>
        </motion.div>
      </div>
    </motion.div>
  )
}

// Compact Gallery component with creative design
const CompactGallery = ({ images }: { images: { src: string; alt: string; caption?: string }[] }) => {
  const [activeIndex, setActiveIndex] = useState(0)
  const [showDetailCard, setShowDetailCard] = useState(false)
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string; caption?: string } | null>(null)
  const [isMounted, setIsMounted] = useState(false)
  const [hoverIndex, setHoverIndex] = useState<number | null>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const [slideDirection, setSlideDirection] = useState<"left" | "right" | null>(null)

  // Add this useEffect hook to handle mounting state
  useEffect(() => {
    setIsMounted(true)
    return () => setIsMounted(false)
  }, [])

  // Open lightbox with specific image
  const handleDetailsClick = (e: React.MouseEvent, image: { src: string; alt: string; caption?: string }) => {
    e.stopPropagation()
    setSelectedImage(image)
    setShowDetailCard(true)
    // Prevent body scrolling when detail card is open
    document.body.style.overflow = "hidden"
  }

  // Close lightbox
  const closeDetailCard = () => {
    setShowDetailCard(false)
    document.body.style.overflow = "auto"
  }

  // Navigate through lightbox images
  const navigateImages = (direction: "prev" | "next", e?: React.MouseEvent) => {
    // Stop propagation if event is provided
    if (e) {
      e.stopPropagation()
    }

    if (!selectedImage) return

    const currentIndex = images.findIndex((img) => img.src === selectedImage.src)
    if (currentIndex === -1) return

    let newIndex
    if (direction === "prev") {
      // Go to previous image or wrap to the end
      newIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
      setSlideDirection("right")
    } else {
      // Go to next image or wrap to the beginning
      newIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1
      setSlideDirection("left")
    }

    // Set slide direction first, then update the image after a short delay
    setTimeout(() => {
      setSelectedImage(images[newIndex])
      // Reset slide direction after a short delay to prepare for the next transition
      setTimeout(() => setSlideDirection(null), 50)
    }, 300)
  }

  // Close detail card when clicking outside
  const handleClickOutside = (e: MouseEvent) => {
    const target = e.target as HTMLElement
    // Only close if clicking directly on the overlay background, not on any controls
    if (
      showDetailCard &&
      !target.closest(".detail-card-content") &&
      !target.closest("button") &&
      target.classList.contains("overlay-background")
    ) {
      closeDetailCard()
    }
  }

  // Close detail card on escape key
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && showDetailCard) {
        closeDetailCard()
      } else if (showDetailCard) {
        if (e.key === "ArrowRight") {
          navigateImages("next")
        } else if (e.key === "ArrowLeft") {
          navigateImages("prev")
        }
      }
    }

    document.addEventListener("keydown", handleEscKey)
    return () => {
      document.removeEventListener("keydown", handleEscKey)
    }
  }, [showDetailCard, selectedImage])

  // Scroll gallery horizontally
  const scrollGallery = (direction: "left" | "right") => {
    if (!galleryRef.current) return

    const scrollAmount = galleryRef.current.clientWidth * 0.6
    galleryRef.current.scrollBy({
      left: direction === "left" ? -scrollAmount : scrollAmount,
      behavior: "smooth",
    })
  }

  // Detail overlay portal component
  const DetailOverlay = () => {
    if (!isMounted || !showDetailCard || !selectedImage) return null

    return createPortal(
      <>
        {/* Animated black overlay with particles */}
        <motion.div
          className="fixed inset-0 w-full h-full bg-black/95 z-[99999] overlay-background"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.4 }}
          onClick={closeDetailCard}
        >
          {/* Animated particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 rounded-full bg-amber-500/30"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.5, 1],
                y: [0, -10, 0],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Number.POSITIVE_INFINITY,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </motion.div>

        {/* Main container */}
        <div
          className="fixed inset-0 w-full h-full flex items-center justify-center z-[99999] p-4"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="relative flex items-center justify-center w-full max-w-4xl">
            {/* Content box */}
            <motion.div
              className="w-full max-w-[90vw] max-h-[90vh] bg-gradient-to-b from-black to-gray-900 border border-amber-500/30 rounded-lg overflow-hidden shadow-2xl shadow-amber-500/20"
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            >
              {/* Header with animated gradient */}
              <div className="relative overflow-hidden">
                <div
                  className="absolute inset-0 bg-gradient-to-r from-amber-600 via-orange-500 to-amber-600 opacity-80"
                  style={{ backgroundSize: "200% 100%", animation: "gradientMove 8s linear infinite" }}
                />

                <div className="relative flex items-center justify-between p-4 z-10">
                  <div className="flex items-center">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-amber-500 flex items-center justify-center mr-3 overflow-hidden"
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      initial={{ rotate: -10 }}
                      animate={{ rotate: 0 }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 5, -5, 0] }}
                        transition={{ duration: 5, repeat: Number.POSITIVE_INFINITY }}
                      >
                        <Camera className="w-6 h-6 text-white" />
                      </motion.div>
                    </motion.div>
                    <div className="text-center">
                      <motion.h3
                        className="text-2xl font-bold text-white"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                      >
                        Image Gallery
                      </motion.h3>
                      <motion.p
                        className="text-sm text-white/90"
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                      >
                        {selectedImage.alt}
                      </motion.p>
                    </div>
                  </div>
                  <motion.button
                    onClick={closeDetailCard}
                    className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-sm text-white hover:bg-white/20 transition-colors flex items-center justify-center"
                    whileHover={{ scale: 1.1, rotate: 90 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <X className="w-5 h-5" />
                  </motion.button>
                </div>

                {/* Decorative elements */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-amber-500/50 to-transparent" />

                {/* Floating decorative elements */}
                <motion.div
                  className="absolute top-2 right-16 w-3 h-3 rounded-full bg-amber-300/30"
                  animate={{ y: [0, -5, 0], opacity: [0.3, 0.7, 0.3] }}
                  transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                />
                <motion.div
                  className="absolute top-6 right-20 w-2 h-2 rounded-full bg-orange-400/30"
                  animate={{ y: [0, -3, 0], opacity: [0.2, 0.5, 0.2] }}
                  transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, delay: 0.5 }}
                />
              </div>

              {/* Content with enhanced animations */}
              <div className="p-6 overflow-hidden max-h-[calc(90vh-160px)]">
                <motion.div
                  className="detail-card-content"
                  initial={{ x: 0 }}
                  animate={{
                    x: slideDirection === "left" ? [0, "100%"] : slideDirection === "right" ? [0, "-100%"] : 0,
                    opacity: slideDirection ? [1, 0] : 1,
                  }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div className="flex flex-col gap-6">
                    {/* Image container with enhanced styling */}
                    <div className="relative w-full aspect-video overflow-hidden rounded-lg group">
                      {/* Decorative corners */}
                      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-amber-500/50 rounded-tl-lg z-10" />
                      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-amber-500/50 rounded-tr-lg z-10" />
                      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-amber-500/50 rounded-bl-lg z-10" />
                      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-amber-500/50 rounded-br-lg z-10" />

                      {/* Subtle glow effect */}
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-tr from-amber-600/10 to-orange-500/10 z-0"
                        animate={{ opacity: [0.3, 0.5, 0.3] }}
                        transition={{ duration: 3, repeat: Number.POSITIVE_INFINITY }}
                      />

                      {/* Image with hover effect */}
                      <div className="relative w-full h-full flex items-center justify-center">
                        <Image
                          src={selectedImage.src || "/placeholder.svg"}
                          alt={selectedImage.alt}
                          fill
                          className="object-contain transition-all duration-500 group-hover:scale-[1.02]"
                        />

                        {/* Image loading animation */}
                        <motion.div
                          className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent"
                          initial={{ x: "-100%", opacity: 0.5 }}
                          animate={{ x: "100%", opacity: 0 }}
                          transition={{ duration: 1.5, ease: "easeInOut" }}
                        />
                      </div>

                      {/* Interactive icons */}
                      <div className="absolute top-3 right-3 flex space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <motion.button
                          className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Download className="w-4 h-4" />
                        </motion.button>
                        <motion.button
                          className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white"
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.9 }}
                        >
                          <Share2 className="w-4 h-4" />
                        </motion.button>
                      </div>
                    </div>

                    {/* Caption with animation */}
                    {selectedImage.caption && (
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 }}
                        className="bg-gradient-to-r from-amber-900/20 via-orange-900/20 to-amber-900/20 rounded-lg p-4"
                      >
                        <div className="flex items-center justify-center gap-2">
                          <Lightbulb className="w-4 h-4 text-amber-500" />
                          <p className="text-gray-300 text-center">{selectedImage.caption}</p>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              </div>

              {/* Enhanced footer with animated elements */}
              <div className="relative p-4 border-t border-amber-500/20">
                {/* Animated background */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-amber-900/10 via-orange-900/20 to-amber-900/10"
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 0%"],
                  }}
                  transition={{ duration: 15, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
                  style={{ backgroundSize: "200% 100%" }}
                />

                {/* Navigation dots with enhanced styling */}
                <div className="relative z-10 flex justify-center">
                  <div className="flex space-x-3 bg-black/30 backdrop-blur-sm px-4 py-2 rounded-full">
                    {images.map((image, index) => (
                      <motion.button
                        key={index}
                        className={`relative ${
                          image.src === selectedImage.src ? "scale-100" : "scale-75"
                        } transition-all duration-300`}
                        whileHover={{ scale: 1.2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => {
                          const direction =
                            index > images.findIndex((img) => img.src === selectedImage.src) ? "next" : "prev"
                          setSlideDirection(direction === "prev" ? "right" : "left")
                          setTimeout(() => {
                            setSelectedImage(images[index])
                            setTimeout(() => setSlideDirection(null), 50)
                          }, 300)
                        }}
                        aria-label={`Go to image ${index + 1}`}
                      >
                        <div
                          className={`w-3 h-3 rounded-full ${
                            image.src === selectedImage.src ? "bg-amber-500" : "bg-gray-600"
                          } hover:bg-amber-400 transition-colors`}
                        />

                        {/* Active indicator glow */}
                        {image.src === selectedImage.src && (
                          <motion.div
                            className="absolute inset-0 rounded-full bg-amber-500/50"
                            animate={{ scale: [1, 1.5, 1], opacity: [0.7, 0, 0.7] }}
                            transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY }}
                          />
                        )}
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Image counter */}
                <div className="absolute right-4 bottom-4 text-xs text-amber-500/70">
                  {images.findIndex((img) => img.src === selectedImage.src) + 1} / {images.length}
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Add custom animation for gradient */}
        <style jsx global>{`
          @keyframes gradientMove {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}</style>
      </>,
      document.body,
    )
  }

  return (
    <div className="not-prose my-8">
      {/* Compact horizontal gallery */}
      <div className="relative">
        {/* Navigation buttons */}
        <button
          className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-amber-600/80 transition-colors"
          onClick={() => scrollGallery("left")}
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <button
          className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-amber-600/80 transition-colors"
          onClick={() => scrollGallery("right")}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Scrollable gallery */}
        <div
          ref={galleryRef}
          className="flex overflow-x-auto pb-4 hide-scrollbar gap-3 px-2"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {images.map((image, idx) => (
            <motion.div
              key={`gallery-${idx}`}
              className="relative flex-shrink-0 cursor-pointer rounded-lg overflow-hidden"
              style={{ width: "180px", height: "120px" }}
              whileHover={{ scale: 1.05 }}
              onHoverStart={() => setHoverIndex(idx)}
              onHoverEnd={() => setHoverIndex(null)}
              onClick={(e) => handleDetailsClick(e, image)}
            >
              <Image src={image.src || "/placeholder.svg"} alt={image.alt} fill className="object-cover" />

              {/* Hover overlay */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex items-end"
                initial={{ opacity: 0 }}
                animate={{ opacity: hoverIndex === idx ? 1 : 0 }}
                transition={{ duration: 0.2 }}
              >
                <div className="p-2 w-full">
                  <p className="text-white text-xs line-clamp-2 text-center">{image.alt}</p>
                </div>
              </motion.div>

              {/* Active indicator */}
              {idx === activeIndex && <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-amber-500"></div>}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Featured image preview */}
      <motion.div
        className="mt-4 relative rounded-lg overflow-hidden"
        style={{ height: "280px" }}
        layoutId={`preview-${activeIndex}`}
      >
        <Image
          src={images[activeIndex].src || "/placeholder.svg"}
          alt={images[activeIndex].alt}
          fill
          className="object-cover"
          onClick={(e) => handleDetailsClick(e, images[activeIndex])}
        />

        {/* Caption overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
          <div className="p-4 w-full">
            <p className="text-white text-sm font-medium">{images[activeIndex].caption || images[activeIndex].alt}</p>
          </div>
        </div>

        {/* Quick navigation dots */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5">
          {images.map((_, idx) => (
            <button
              key={`dot-${idx}`}
              className={`w-2 h-2 rounded-full transition-all ${
                idx === activeIndex ? "bg-amber-500 w-4" : "bg-white/50 hover:bg-white/80"
              }`}
              onClick={(e) => {
                e.stopPropagation()
                setActiveIndex(idx)
              }}
            />
          ))}
        </div>

        {/* View fullscreen button */}
        <div className="absolute top-3 right-3">
          <motion.button
            className="w-8 h-8 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center text-white"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => handleDetailsClick(e, images[activeIndex])}
          >
            <Maximize2 className="w-4 h-4" />
          </motion.button>
        </div>
      </motion.div>

      {/* Render the detail overlay using portal */}
      <DetailOverlay />

      {/* Add custom CSS for hiding scrollbar */}
      <style jsx global>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </div>
  )
}

// Update the EnhancedContent component to create alternating content/image sections
const EnhancedContent = ({
  content,
  postId,
  images,
}: { content: string; postId: number; images?: { src: string; alt: string; caption?: string }[] }) => {
  // Process the content to add our custom elements
  const processedContent = content
    // Make the text lighter
    .replace(/<p>/g, '<p class="text-white/90">')
    .replace(/<strong>/g, '<strong class="text-white font-semibold">')

  // Split content into paragraphs to create content blocks
  const paragraphs = processedContent.split("</p>")
  const contentBlocks = []

  // Group paragraphs into blocks of 2-3 paragraphs each
  for (let i = 0; i < paragraphs.length; i += 2) {
    if (paragraphs[i].trim()) {
      const block = paragraphs
        .slice(i, i + 2)
        .filter((p) => p.trim())
        .map((p) => p + "</p>")
        .join("")

      if (block) {
        contentBlocks.push(block)
      }
    }
  }

  // If no images, just return the processed content
  if (!images || images.length === 0 || contentBlocks.length === 0) {
    return <div dangerouslySetInnerHTML={{ __html: processedContent }} />
  }

  // Create alternating content/image sections
  const sections = []
  const maxSections = Math.min(contentBlocks.length, images.length)

  for (let i = 0; i < maxSections; i++) {
    const isEven = i % 2 === 0
    const contentHtml = contentBlocks[i]
    const image = images[i]

    sections.push(
      <motion.div
        key={`section-${i}`}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true, margin: "-100px" }}
        className={`flex flex-col ${isEven ? "md:flex-row" : "md:flex-row-reverse"} gap-8 my-16 items-center`}
      >
        {/* Content side */}
        <div className={`flex-1 prose prose-lg prose-invert ${isEven ? "md:pr-8" : "md:pl-8"}`}>
          <div
            className={`p-6 rounded-lg bg-gradient-to-br ${
              isEven
                ? "from-amber-900/20 to-orange-900/10 border-l-4 border-amber-500/50"
                : "from-orange-900/20 to-amber-900/10 border-r-4 border-orange-500/50"
            }`}
          >
            <div dangerouslySetInnerHTML={{ __html: contentHtml }} />

            {/* Section number indicator */}
            <div
              className={`flex items-center gap-2 mt-4 text-sm text-amber-500/70 ${isEven ? "justify-start" : "justify-end"}`}
            >
              <div className="w-8 h-8 rounded-full bg-amber-500/20 flex items-center justify-center">{i + 1}</div>
              <span>Section {i + 1}</span>
            </div>
          </div>
        </div>

        {/* Image side */}
        <div className="flex-1">
          <div
            className={`relative overflow-hidden rounded-lg ${isEven ? "rounded-tr-[40px]" : "rounded-tl-[40px]"} shadow-xl shadow-amber-900/20`}
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={image.src || "/placeholder.svg"}
                alt={image.alt}
                fill
                className="object-cover transition-all duration-500 hover:scale-105"
              />

              {/* Decorative elements */}
              <div
                className={`absolute ${isEven ? "right-0 bottom-0" : "left-0 bottom-0"} w-16 h-16 border-4 border-amber-500/30 rounded-full -mb-8 -mr-8 z-10`}
              ></div>
              <div
                className={`absolute ${isEven ? "left-4 top-4" : "right-4 top-4"} w-20 h-1 bg-gradient-to-r from-amber-500 to-transparent`}
              ></div>

              {/* Caption overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                <div className="p-4 w-full">
                  <p className="text-white text-center font-medium">{image.caption || image.alt}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>,
    )
  }

  // Add any remaining content
  if (contentBlocks.length > images.length) {
    const remainingContent = contentBlocks.slice(images.length).join("")
    sections.push(
      <div key="remaining-content" className="prose prose-lg prose-invert max-w-none my-16">
        <div dangerouslySetInnerHTML={{ __html: remainingContent }} />
      </div>,
    )
  }

  // Add any remaining images in a gallery
  if (images.length > contentBlocks.length) {
    sections.push(
      <div key="remaining-images" className="my-16">
        <h3 className="text-2xl font-bold text-white mb-8 flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center">
            <Camera className="w-5 h-5 text-amber-500" />
          </div>
          Galerie Supplémentaire
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {images.slice(contentBlocks.length).map((image, idx) => (
            <div key={`extra-img-${idx}`} className="relative overflow-hidden rounded-lg shadow-lg">
              <div className="relative aspect-[4/3]">
                <Image
                  src={image.src || "/placeholder.svg"}
                  alt={image.alt}
                  fill
                  className="object-cover transition-all duration-500 hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-4 w-full">
                    <p className="text-white text-center font-medium">{image.caption || image.alt}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>,
    )
  }

  return <div>{sections}</div>
}

export default function BlogPostPage({ post }: BlogPostPageProps) {
  const [copied, setCopied] = useState(false)
  const [scrollProgress, setScrollProgress] = useState(0)
  const [liked, setLiked] = useState(false)
  const [showFlash, setShowFlash] = useState(false)
  const articleRef = useRef<HTMLElement>(null)

  // Handle scroll progress
  useEffect(() => {
    const handleScroll = () => {
      if (!articleRef.current) return

      const totalHeight = articleRef.current.scrollHeight - window.innerHeight
      const scrollPosition = window.scrollY

      if (totalHeight <= 0) return

      const progress = Math.min(scrollPosition / totalHeight, 1)
      setScrollProgress(progress)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // Copy URL to clipboard
  const copyToClipboard = () => {
    navigator.clipboard.writeText(window.location.href)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  // Camera flash effect
  const triggerFlash = () => {
    setShowFlash(true)
    setTimeout(() => setShowFlash(false), 150)
  }

  // Get related posts (excluding current post)
  // Fix: Use some() with the array of tags instead of split()
  const relatedPosts = posts
    .filter((p) => p.id !== post.id && p.tags.some((tag) => post.tags.includes(tag)))
    .slice(0, 3)

  // If we don't have enough related posts by tag, add some random ones
  if (relatedPosts.length < 3) {
    const randomPosts = posts
      .filter((p) => p.id !== post.id && !relatedPosts.some((rp) => rp.id === p.id))
      .slice(0, 3 - relatedPosts.length)

    relatedPosts.push(...randomPosts)
  }

  // Parallax effect for hero image
  const { scrollY } = useScroll()
  const heroImageY = useTransform(scrollY, [0, 500], [0, 150])
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3])

  // Floating icons animation
  const icons = [Camera, Aperture, PolaroidIcon, Film, Smile, Popcorn]

  return (
    <div className="min-h-screen bg-black">
      {/* Camera flash effect */}
      <AnimatePresence>
        {showFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 bg-white z-50"
          />
        )}
      </AnimatePresence>

      {/* Reading progress bar */}
      <div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-amber-600 to-orange-500 z-50 origin-left transition-transform duration-150"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-black z-10" />

        {/* Parallax hero image */}
        <motion.div
          className="absolute inset-0 scale-110"
          style={{
            y: heroImageY,
            opacity: heroOpacity,
          }}
        >
          <Image src={post.img || "/placeholder.svg"} alt={post.label} fill priority className="object-cover" />
        </motion.div>

        {/* Floating elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-[5] pointer-events-none"
        >
          {/* Floating icons */}
          {icons.map((Icon, index) => (
            <motion.div
              key={index}
              animate={{
                y: [0, -15 - index * 5, 0],
                x: [0, 10 + index * 3, 0],
                rotate: [0, index % 2 === 0 ? 10 : -10, 0],
              }}
              transition={{
                repeat: Number.POSITIVE_INFINITY,
                duration: 6 + index,
                ease: "easeInOut",
                delay: index * 0.5,
              }}
              className={`absolute ${
                index % 3 === 0
                  ? "top-[20%] left-[15%]"
                  : index % 3 === 1
                    ? "top-[30%] right-[20%]"
                    : "bottom-[25%] left-[25%]"
              }`}
            >
              <div
                className={`w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-amber-500/30 to-orange-600/30 backdrop-blur-sm flex items-center justify-center`}
              >
                <Icon className="w-6 h-6 md:w-8 md:h-8 text-white/70" />
              </div>
            </motion.div>
          ))}

          {/* Decorative elements */}
          <motion.div
            animate={{
              y: [0, 20, 0],
              x: [0, -15, 0],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 7,
              ease: "easeInOut",
              delay: 1,
            }}
            className="absolute top-[40%] right-[30%]"
          >
            <div className="w-20 h-20 md:w-32 md:h-32 rounded-tl-[40px] rounded-br-[40px] border-2 border-orange-500/40 rotate-12" />
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center pt-[10vh]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center gap-2 mb-6 bg-amber-600/20 backdrop-blur-md px-4 py-2 rounded-full border border-amber-500/30"
          >
            <Camera className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300">Photobooth Blog</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-3xl md:text-5xl font-bold text-white mb-6 max-w-4xl"
          >
            {post.label}
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center gap-6 text-white/80"
          >
            <span className="flex items-center gap-2">
              <Calendar className="w-4 h-4 text-amber-500" />
              {post.date}
            </span>
            <span className="flex items-center gap-2">
              <Tag className="w-4 h-4 text-amber-500" />
              {post.tags.join(", ")}
            </span>
          </motion.div>

          {/* Take photo button */}
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            whileTap={{ scale: 0.95 }}
            onClick={triggerFlash}
            className="mt-8 px-6 py-3 bg-gradient-to-r from-amber-600 to-orange-600 rounded-full text-white font-medium flex items-center gap-2 hover:from-amber-500 hover:to-orange-500 transition-all shadow-lg shadow-amber-600/20 hover:shadow-amber-600/40"
          >
            <Zap className="w-5 h-5" />
            Prendre une photo
          </motion.button>
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />

        {/* Film strip decoration */}
        <div className="absolute bottom-0 left-0 right-0 h-16 z-10 overflow-hidden">
          <div className="flex">
            {Array.from({ length: 30 }).map((_, i) => (
              <div key={i} className="h-12 w-12 flex flex-col">
                <div className="h-2 bg-gray-800 border-r border-black"></div>
                <div className="flex-1 bg-gray-900 border-r border-black"></div>
                <div className="h-2 bg-gray-800 border-r border-black"></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Content */}
      <article ref={articleRef} className="relative mx-auto sm:px-0 md:px-0 py-12 md:py-20 w-[90%] max-w-4xl">
        {/* Back to blog link */}
        <div className="mb-12">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-amber-500 hover:text-amber-400 transition-colors group"
          >
            <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
            <span className="text-sm uppercase font-medium">Retour au Blog</span>
          </Link>
        </div>

        {/* Social sharing sidebar - Desktop */}
        <div className="hidden lg:block fixed left-8 top-1/2 transform -translate-y-1/2 z-40">
          <div className="flex flex-col items-center gap-4 bg-white/5 backdrop-blur-md p-3 rounded-full">
            <button
              onClick={() => setLiked(!liked)}
              className={`p-2 rounded-full transition-colors ${liked ? "bg-amber-600 text-white" : "bg-white/10 text-white/70 hover:bg-white/20"}`}
              aria-label="Like article"
            >
              <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
            </button>

            <button
              onClick={() =>
                window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, "_blank")
              }
              className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              aria-label="Share on Facebook"
            >
              <Facebook className="w-5 h-5" />
            </button>

            <button
              onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}`, "_blank")}
              className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              aria-label="Share on Twitter"
            >
              <Twitter className="w-5 h-5" />
            </button>

            <button
              onClick={() =>
                window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, "_blank")
              }
              className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              aria-label="Share on LinkedIn"
            >
              <Linkedin className="w-5 h-5" />
            </button>

            <button
              onClick={copyToClipboard}
              className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors relative"
              aria-label="Copy link"
            >
              {copied ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}

              {copied && (
                <span className="absolute left-full ml-2 whitespace-nowrap bg-black/80 text-white text-xs py-1 px-2 rounded">
                  Copié!
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Social sharing - Mobile */}
        <div className="lg:hidden flex items-center justify-center gap-3 mb-8">
          <button
            onClick={() => setLiked(!liked)}
            className={`p-2 rounded-full transition-colors ${liked ? "bg-amber-600 text-white" : "bg-white/10 text-white/70"}`}
            aria-label="Like article"
          >
            <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
          </button>

          <button
            onClick={() =>
              window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, "_blank")
            }
            className="p-2 rounded-full bg-white/10 text-white/70"
            aria-label="Share on Facebook"
          >
            <Facebook className="w-5 h-5" />
          </button>

          <button
            onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}`, "_blank")}
            className="p-2 rounded-full bg-white/10 text-white/70"
            aria-label="Share on Twitter"
          >
            <Twitter className="w-5 h-5" />
          </button>

          <button
            onClick={() =>
              window.open(`https://www.linkedin.com/sharing/share-offsite/?url=${window.location.href}`, "_blank")
            }
            className="p-2 rounded-full bg-white/10 text-white/70"
            aria-label="Share on LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </button>

          <button
            onClick={copyToClipboard}
            className="p-2 rounded-full bg-white/10 text-white/70 relative"
            aria-label="Copy link"
          >
            {copied ? <CheckCircle className="w-5 h-5 text-green-500" /> : <Copy className="w-5 h-5" />}
          </button>
        </div>

        {/* Article content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="prose prose-lg prose-invert max-w-none"
        >
          {/* Enhanced content with custom components */}
          <EnhancedContent content={post.content} postId={post.id} images={post.images} />
        </motion.div>

        {/* Featured images gallery */}
        {post.images && post.images.length > 0 && (
          <div className="mt-16">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-white flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-amber-600/20 flex items-center justify-center">
                  <Camera className="w-4 h-4 text-amber-500" />
                </div>
                Galerie Interactive
              </h3>
              <motion.div
                className="text-amber-500 text-sm flex items-center gap-1"
                animate={{ x: [0, 5, 0] }}
                transition={{ repeat: Number.POSITIVE_INFINITY, duration: 1.5 }}
              >
                <span className="text-xs">Faites défiler pour voir plus</span>
                <ArrowRight className="w-3 h-3" />
              </motion.div>
            </div>
            <CompactGallery images={post.images} />
          </div>
        )}

        {/* Article footer */}
        <div className="mt-16 pt-8 border-t border-white/10">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLiked(!liked)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                  liked ? "bg-amber-600 text-white" : "bg-white/10 text-white/70 hover:bg-white/20"
                }`}
              >
                <Heart className={`w-5 h-5 ${liked ? "fill-current" : ""}`} />
                <span>{liked ? "Aimé" : "J'aime"}</span>
              </button>

              <button
                onClick={() => document.getElementById("comments")?.scrollIntoView({ behavior: "smooth" })}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Commenter</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-white/60 text-sm">Partager:</span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() =>
                    window.open(`https://www.facebook.com/sharer/sharer.php?u=${window.location.href}`, "_blank")
                  }
                  className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
                  aria-label="Share on Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </button>

                <button
                  onClick={() => window.open(`https://twitter.com/intent/tweet?url=${window.location.href}`, "_blank")}
                  className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors"
                  aria-label="Share on Twitter"
                >
                  <Twitter className="w-4 h-4" />
                </button>

                <button
                  onClick={copyToClipboard}
                  className="p-2 rounded-full bg-white/10 text-white/70 hover:bg-white/20 transition-colors relative"
                  aria-label="Copy link"
                >
                  {copied ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Posts */}
        <div className="mt-20">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">Articles Connexes</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {relatedPosts.map((relatedPost, index) => (
              <Link href={relatedPost.url} key={relatedPost.id} className="block">
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative flex flex-col bg-gradient-to-b from-white/5 to-transparent rounded-tl-[30px] rounded-br-[30px] overflow-hidden h-full"
                >
                  {/* Hover glow effect */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-amber-600/20 via-transparent to-orange-500/20 rounded-tl-[30px] rounded-br-[30px]" />

                  {/* Content */}
                  <div className="p-4 flex flex-col h-full z-10">
                    <div className="relative w-full aspect-[4/3] overflow-hidden mb-4 rounded-tl-[20px] rounded-br-[20px]">
                      <Image
                        src={relatedPost.img || "/placeholder.svg"}
                        alt={`Image for ${relatedPost.label}`}
                        fill
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                      />

                      {/* Overlay on hover - Fixed to show on hover */}
                      <div className="absolute inset-0 rounded-tl-[20px] rounded-br-[20px] bg-gradient-to-br from-amber-600/70 to-orange-500/70 opacity-0 group-hover:opacity-90 transition-all duration-500 ease-in-out flex items-center justify-center">
                        <span className="text-white font-medium">Lire</span>
                      </div>
                    </div>

                    <h3 className="text-white text-lg font-medium group-hover:text-amber-400 transition-colors line-clamp-2 mb-auto">
                      {relatedPost.label}
                    </h3>

                    <div className="mt-3">
                      <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-500 group-hover:text-amber-400 transition-colors">
                        Lire l'article
                        <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </motion.article>
              </Link>
            ))}
          </div>
        </div>

        {/* Comments section placeholder */}
        <div id="comments" className="mt-20 pt-10 border-t border-white/10">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-10 h-10 rounded-full bg-amber-600/20 flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-amber-500" />
            </div>
            <h2 className="text-2xl font-bold text-white">Commentaires</h2>
          </div>

          <div className="bg-white/5 backdrop-blur-sm rounded-lg p-8 text-center">
            <p className="text-white/90 mb-4">Les commentaires ne sont pas encore disponibles sur cet article.</p>
            <button className="px-6 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-full transition-colors">
              Soyez le premier à commenter
            </button>
          </div>
        </div>
      </article>
    </div>
  )
}
