"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { products } from "@/constant/products"
import { Clock, ArrowRight } from "lucide-react"
import Image from "next/image"
import { useRef, useState, useEffect } from "react"
import { useInView } from "framer-motion"

export default function ProductShowcase() {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.05, // Reduce the amount needed to trigger the animation
    margin: "0px 0px -50px 0px", // Adjust the margin to be more forgiving
  })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      // Set initial state
      handleResize()

      // Add event listener
      window.addEventListener("resize", handleResize)

      // Clean up
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  const gridClassName =
    products.length === 1
      ? "flex justify-center"
      : products.length <= 3
        ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-3 justify-center"
        : "grid gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"

  return (
    <section
      id="product-showcase"
      ref={ref}
      className="relative min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 py-20"
    >
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY }}
          className="absolute -left-4 top-10 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, delay: 2, repeat: Number.POSITIVE_INFINITY }}
          className="absolute right-0 top-1/3 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{ duration: 8, delay: 4, repeat: Number.POSITIVE_INFINITY }}
          className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-yellow-500/10 blur-3xl"
        />
      </div>

      <div className="relative mx-auto w-11/12 max-w-7xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="mb-6 text-4xl font-extrabold tracking-tight text-white md:text-5xl lg:text-6xl">
            Découvrez nos{" "}
            <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
              Photobooths Uniques
            </span>
          </h2>
          <p className="mx-auto max-w-4xl text-lg text-gray-300">
            Explorez <span className="text-orange-500">nos {products.length} modèles de photobooths</span> exceptionnels
            disponibles à la vente au Maroc. Idéals pour les agences événementielles, photographes, salles des fêtes,
            restaurants et hôtels cherchant à offrir une expérience unique à leurs clients.
          </p>
        </motion.div>

        <div className={gridClassName}>
          {products.map((product, index) => (
            <Link href={`/vente-bornes/${product.id}`} key={product.id}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{
                  duration: 0.6,
                  delay: Math.min(index * 0.1, 0.5), // Cap the delay to prevent excessive waiting on mobile
                }}
                className="group relative aspect-square overflow-hidden cursor-pointer rounded-tl-[80px] rounded-br-[80px]"
                style={{ maxWidth: "400px", width: "100%" }}
              >
                <div className="relative w-full h-full">
                  <Image
                    src={product.image || "/placeholder.svg"}
                    alt={product.title}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-110 rounded-tl-[80px] rounded-br-[80px] group-hover:rounded-tl-lg group-hover:rounded-br-lg"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    priority
                  />
                </div>

                {/* Default overlay that fades out on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:opacity-0 transition-opacity duration-300" />

                {/* Default title that fades out on hover */}
                <div className="absolute bottom-4 left-4 right-4 z-10 group-hover:opacity-0 transition-opacity duration-300">
                  <h3 className="text-xl font-semibold text-white">{product.title}</h3>
                </div>

                {/* Hover content that fades in */}
                <div className="absolute inset-0 bg-black/80 flex flex-col justify-center items-center p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-xl font-semibold bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent mb-2 text-center">
                    {product.title}
                  </h3>
                  <div className="mb-4 flex items-center justify-center text-sm text-gray-300">
                    <Clock className="mr-2 h-4 w-4" />
                    <span>Livré en 3 jours</span>
                  </div>
                  <p className="text-gray-300 text-sm mb-4 text-center">
                    Découvrez ce modèle unique et comment il peut transformer vos événements.
                  </p>
                  <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-amber-500 to-orange-600 text-white text-sm font-medium transition-transform duration-300 hover:scale-105">
                    EN SAVOIR PLUS <ArrowRight className="w-4 h-4" />
                  </div>
                </div>

                {/* Border effect that appears on hover */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-orange-500 rounded-xl transition-all duration-300 z-[998]" />
              </motion.div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
