"use client"

import Image from "next/image"
import { posts } from "@/constant/posts"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

const LatestPosts = () => {
  const ref = useRef(null)
  const isInView = useInView(ref, {
    once: true,
    amount: 0.1,
    margin: "0px 0px -100px 0px",
  })
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    if (typeof window !== "undefined") {
      setIsMobile(window.innerWidth < 768)

      const handleResize = () => {
        setIsMobile(window.innerWidth < 768)
      }

      window.addEventListener("resize", handleResize)
      return () => window.removeEventListener("resize", handleResize)
    }
  }, [])

  // Get only the 4 most recent posts
  const latestPosts = [...posts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 4)

  return (
    <section ref={ref} className="relative mx-auto sm:px-0 md:px-0 py-8 md:py-16 w-[90%] z-50">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6 }}
        className="text-white text-center text-3xl md:text-3xl font-medium mb-6"
      >
        Nouveautés et articles récents
      </motion.h2>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pt-4 md:pt-12 md:gap-14">
        {latestPosts.map((post, index) => (
          <motion.article
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
            transition={{
              duration: 0.6,
              delay: isMobile ? index * 0.05 : index * 0.1,
            }}
            className="flex flex-col md:flex-row items-center gap-6"
          >
            <Link href={post.url || "#"} className="block w-full md:w-[300px] flex-shrink-0">
              <div className="relative w-full md:w-[300px] h-[225px] overflow-hidden group cursor-pointer">
                <Image
                  src={post.img || "/placeholder.svg?height=225&width=300"}
                  alt={`Image for ${post.label}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 300px"
                  priority={true}
                  className="rounded-tl-[60px] rounded-br-[60px] object-cover"
                  quality={90}
                />
                <div
                  className="absolute inset-0 rounded-tl-[60px] rounded-br-[60px] bg-orange-500/40 
                  opacity-0 group-hover:opacity-100 transition-all duration-300 ease-in-out
                  flex items-center justify-center"
                >
                  <span className="text-white font-medium text-5xl">...</span>
                </div>
              </div>
            </Link>
            <div className="flex flex-col gap-3 flex-1">
              <Link href={post.url || "#"}>
                <h3 className="text-white text-lg xl:text-xl font-medium hover:text-orange-500/80 cursor-pointer transition-colors">
                  {post.label}
                </h3>
              </Link>
              <p className="text-white/70 text-sm">
                {Array.isArray(post.tags) ? post.tags.join(", ") : post.tags} /{" "}
                <time dateTime={post.date}>{post.date}</time>
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* "Learn More" Button Positioning Update */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-8 text-center"
      >
        <Link href="/blog">
          <p className="sm:text-[12px] md:text-sm mb-[0.2rem] uppercase flex items-center justify-end gap-2 text-orange-500">
            Learn More <ArrowRight className="w-3 h-3" />
          </p>
        </Link>
      </motion.div>
    </section>
  )
}

export default LatestPosts
