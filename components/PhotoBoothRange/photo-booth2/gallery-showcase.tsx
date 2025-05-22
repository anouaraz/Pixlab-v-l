"use client"
import { useState, useRef } from "react"
import Image from "next/image"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { ChevronLeft, ChevronRight, X, Download, Share2 } from "lucide-react"
import { Button } from "@/components/ui/button"

interface GalleryShowcaseProps {
  images: string[]
  productName: string
}

export default function GalleryShowcase({ images, productName }: GalleryShowcaseProps) {
  const [selectedImage, setSelectedImage] = useState<string | null>(null)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  return (
    <section ref={ref} className="py-16 sm:py-20 md:py-24 bg-black relative">
      {/* Orange glow effect */}
      <div className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] sm:w-[30vw] sm:h-[30vw] rounded-full bg-orange-500/20 blur-[100px]" />

      <div className="container mx-auto px-4">
        <motion.div
          className="text-center mb-10 sm:mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-white">
            GALERIE <span className="text-orange-500">PHOTOS</span>
          </h2>
          <p className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto">
            Découvrez les moments magiques capturés par notre {productName}. Chaque image raconte une histoire unique!
          </p>
        </motion.div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
              whileHover={{ y: -5 }}
              className="relative aspect-square cursor-pointer group"
              onClick={() => setSelectedImage(image)}
            >
              {/* Orange border glow effect on hover */}
              <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-600 rounded-md opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></div>

              <div className="relative h-full rounded-md overflow-hidden border border-orange-500/30 group-hover:border-transparent transition-colors duration-300">
                <Image
                  src={image || "/placeholder.svg?height=400&width=400"}
                  alt={`Gallery image ${index + 1}`}
                  width={400}
                  height={400}
                  className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
                />

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-orange-500/80 flex items-center justify-center">
                    <span className="text-white text-lg sm:text-xl">+</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 bg-black/95 flex items-center justify-center z-50 p-2 sm:p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-5xl max-h-[80vh]"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  {/* Orange border glow effect */}
                  <div className="absolute -inset-1 bg-gradient-to-r from-orange-500 to-amber-600 rounded-lg opacity-70 blur-sm"></div>

                  <div className="relative rounded-lg overflow-hidden border border-orange-500/50">
                    <Image
                      src={selectedImage || "/placeholder.svg"}
                      alt="Selected gallery image"
                      width={1600}
                      height={900}
                      className="object-contain max-h-[70vh]"
                      sizes="100vw"
                      priority
                    />
                  </div>
                </div>

                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-black/50 border-orange-500/50 hover:bg-black/70 hover:border-orange-500 text-white rounded-full text-xs sm:text-sm"
                  >
                    <Download className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    <span>Télécharger</span>
                  </Button>

                  <Button
                    variant="outline"
                    size="sm"
                    className="bg-black/50 border-orange-500/50 hover:bg-black/70 hover:border-orange-500 text-white rounded-full text-xs sm:text-sm"
                  >
                    <Share2 className="w-3 h-3 sm:w-4 sm:h-4 mr-1" />
                    <span>Partager</span>
                  </Button>
                </div>
              </motion.div>

              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-2 right-2 sm:top-4 sm:right-4 text-white hover:text-orange-400 bg-black/50 p-2 rounded-full"
                aria-label="Close lightbox"
              >
                <X className="h-5 w-5 sm:h-6 sm:w-6" />
              </button>

              {/* Lightbox Navigation */}
              <Button
                variant="outline"
                size="icon"
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border-orange-500/50 hover:bg-black/70 hover:border-orange-500 text-white w-8 h-8 sm:w-10 sm:h-10"
                onClick={(e) => {
                  e.stopPropagation()
                  const currentIndex = images.indexOf(selectedImage)
                  const prevIndex = currentIndex === 0 ? images.length - 1 : currentIndex - 1
                  setSelectedImage(images[prevIndex])
                }}
                aria-label="Previous image"
              >
                <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>

              <Button
                variant="outline"
                size="icon"
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 rounded-full bg-black/50 border-orange-500/50 hover:bg-black/70 hover:border-orange-500 text-white w-8 h-8 sm:w-10 sm:h-10"
                onClick={(e) => {
                  e.stopPropagation()
                  const currentIndex = images.indexOf(selectedImage)
                  const nextIndex = currentIndex === images.length - 1 ? 0 : currentIndex + 1
                  setSelectedImage(images[nextIndex])
                }}
                aria-label="Next image"
              >
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}
