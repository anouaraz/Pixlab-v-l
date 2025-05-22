"use client"

import { mockReviews } from "@/constant/mockReviews"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { motion, useInView } from "framer-motion"
import { Star, Quote } from "lucide-react"

const Reviews = () => {
  const scrollRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  })

  const [containerWidth, setContainerWidth] = useState(0)
  const [scrollWidth, setScrollWidth] = useState(0)
  const [isPaused, setIsPaused] = useState(false)

  // Responsive animation speed
  const [animationSpeed, setAnimationSpeed] = useState(40)

  // Adjust animation speed based on screen size
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth
      if (width < 640) {
        // mobile
        setAnimationSpeed(25) // slower on mobile
      } else if (width < 1024) {
        // tablet
        setAnimationSpeed(30)
      } else {
        // desktop
        setAnimationSpeed(40)
      }
    }

    handleResize() // Set initial value
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  // Animation speed - pixels per second
  const speed = 40

  // Setup the animation and measurements
  useEffect(() => {
    if (!isInView || !scrollRef.current || !containerRef.current) return

    // Get the width of the content
    const scrollContainer = scrollRef.current
    const containerElement = containerRef.current

    setScrollWidth(scrollContainer.scrollWidth)
    setContainerWidth(containerElement.clientWidth)

    // Clone the content for seamless looping
    const originalContent = Array.from(scrollContainer.children)
    originalContent.forEach((child) => {
      const clone = child.cloneNode(true)
      scrollContainer.appendChild(clone)
    })

    // Set the initial position
    let startTime: number | null = null
    let animationFrameId: number | null = null
    let currentTranslate = 0

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      if (!scrollContainer) return

      // Don't animate if paused
      if (isPaused) {
        startTime = timestamp - (currentTranslate / animationSpeed) * 1000
        animationFrameId = requestAnimationFrame(animate)
        return
      }

      // Calculate how much to move based on elapsed time
      const elapsed = timestamp - startTime
      currentTranslate = (elapsed * animationSpeed) / 1000

      // Reset when we've scrolled through the first set of items
      if (currentTranslate >= scrollWidth / 2) {
        startTime = timestamp
        currentTranslate = 0
      }

      // Apply the transform
      scrollContainer.style.transform = `translateX(${-currentTranslate}px)`

      animationFrameId = requestAnimationFrame(animate)
    }

    animationFrameId = requestAnimationFrame(animate)

    // Cleanup
    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId)
      }
    }
  }, [isInView, isPaused, animationSpeed])

  return (
    <section ref={sectionRef} className="py-8 sm:py-12 md:py-16 bg-black overflow-hidden">
      <div className="w-[90%] mx-auto px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-4">
            Ce que disent nos clients
          </h2>
          <p className="text-gray-400 max-w-xs sm:max-w-md md:max-w-xl lg:max-w-2xl mx-auto text-sm sm:text-base">
            Découvrez les expériences de nos clients avec nos solutions de photobooth interactives
          </p>
        </motion.div>

        <div
          ref={containerRef}
          className="overflow-hidden relative"
          style={{
            maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
            WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          onFocus={() => setIsPaused(true)}
          onBlur={() => setIsPaused(false)}
        >
          <div
            ref={scrollRef}
            className="flex gap-6 will-change-transform"
            style={{
              width: "fit-content",
              opacity: isInView ? 1 : 0,
              transition: "opacity 0.6s ease-in-out",
            }}
          >
            {mockReviews.map((review, index) => (
              <motion.div
                key={`${review.id}-${index}`}
                className="min-w-[250px] sm:min-w-[300px] md:min-w-[350px] lg:min-w-[400px] bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg p-4 sm:p-5 md:p-6 rounded-lg border border-orange-500/20 shadow-lg transition-all duration-300 hover:border-orange-500/40 hover:shadow-orange-500/5"
                whileHover={{ y: -5 }}
              >
                <div className="relative mb-6">
                  <Quote className="absolute -top-2 -left-2 w-8 h-8 text-orange-500/30" />
                </div>

                <p className="text-gray-300 mb-4 sm:mb-6 line-clamp-3 relative z-10 text-sm sm:text-base">
                  {review.text}
                </p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center">
                    <div className="relative w-10 h-10 sm:w-12 sm:h-12 border-2 border-orange-500/30 rounded-full overflow-hidden">
                      <Image
                        src={review.profile_photo_url || "/placeholder.svg?height=48&width=48"}
                        alt={review.author_name}
                        fill
                        className="rounded-full object-cover"
                      />
                    </div>
                    <div className="ml-3 sm:ml-4">
                      <h3 className="font-semibold text-white text-sm sm:text-base">{review.author_name}</h3>
                      <p className="text-xs sm:text-sm text-gray-400">{review.relative_time_description}</p>
                    </div>
                  </div>

                  <div className="flex">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star
                        key={i}
                        className={`w-3 h-3 sm:w-4 sm:h-4 ${i < review.rating ? "text-orange-500 fill-orange-500" : "text-gray-600"}`}
                      />
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default Reviews
