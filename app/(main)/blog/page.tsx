"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence, useInView } from "framer-motion"
import { Camera, Search, Calendar, ChevronRight, ChevronLeft, Filter, X, ArrowRight, Sparkles } from "lucide-react"
import { posts, type Post } from "@/constant/posts"

// CSS utility for hiding scrollbars while allowing scrolling
const noScrollbarStyle = `
  .no-scrollbar::-webkit-scrollbar {
    display: none;
  }
  .no-scrollbar {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`

// Animation variants
const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
}

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// PostCard component to handle individual post rendering
const PostCard = ({ post }: { post: Post }) => {
  const [isInView, setIsInView] = useState(false)
  const postRef = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsInView(true)
            observer.unobserve(entry.target)
          }
        })
      },
      {
        rootMargin: "0px",
        threshold: 0.2,
      },
    )

    if (postRef.current) {
      observer.observe(postRef.current)
    }

    return () => {
      if (postRef.current) {
        observer.unobserve(postRef.current)
      }
    }
  }, [])

  return (
    <Link href={post.url} className="block">
      <motion.article
        ref={postRef}
        style={{
          opacity: isInView ? 1 : 0,
          transform: isInView ? "translateY(0px)" : "translateY(50px)",
          transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.1s",
        }}
        className="group relative flex flex-col bg-gradient-to-b from-white/5 to-transparent rounded-tl-[40px] rounded-br-[40px] overflow-hidden h-full border border-white/10"
      >
        {/* Hover glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-amber-600/20 via-transparent to-orange-500/20 rounded-tl-[40px] rounded-br-[40px]" />

        {/* Content */}
        <div className="p-5 flex flex-col h-full z-10">
          <div className="relative w-full aspect-[4/3] overflow-hidden mb-6">
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10 opacity-30 rounded-tl-[30px] rounded-br-[30px] z-10" />

            <Image
              src={post.img || "/placeholder.svg"}
              alt={`Image for ${post.label}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="rounded-tl-[30px] rounded-br-[30px] object-cover transition-transform duration-700"
            />

            {/* Overlay on hover */}
            <div
              className="absolute inset-0 rounded-tl-[30px] rounded-br-[30px] bg-gradient-to-br from-amber-500 to-orange-500
              opacity-0 group-hover:opacity-80 transition-all duration-500 ease-in-out z-20
              flex flex-col items-center justify-center"
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="flex flex-col items-center"
              >
                <Sparkles className="w-8 h-8 text-white mb-2" />
                <span className="text-white font-medium">Voir l'article</span>
              </motion.div>

              {/* Add tags on top of the overlay */}
              <div className="absolute top-4 left-4">
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-xs font-medium bg-black/30 backdrop-blur-sm text-white rounded-full border border-white/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Tags */}
            {/* <div className="absolute top-4 left-4 z-30">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs font-medium bg-black/50 backdrop-blur-sm text-white rounded-full border border-white/10"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div> */}
          </div>

          <div className="flex items-center gap-4 mb-3 text-xs text-white/60">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-500" />
              <time dateTime={post.date}>{post.date}</time>
            </div>
          </div>

          <h3 className="text-white text-xl font-medium group-hover:text-amber-400 transition-colors mb-3 line-clamp-2">
            {post.label}
          </h3>

          <p className="text-white/70 text-sm mt-1 mb-4 line-clamp-3 flex-grow">{post.excerpt}</p>

          <div className="mt-auto">
            <span className="inline-flex items-center gap-2 text-sm font-medium text-amber-500 group-hover:text-amber-400 transition-colors group/link">
              Lire l'article
              <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
            </span>
          </div>
        </div>
      </motion.article>
    </Link>
  )
}

export default function BlogPage() {
  const [currentPage, setCurrentPage] = useState(1)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeFilter, setActiveFilter] = useState("All")
  const [isFilterOpen, setIsFilterOpen] = useState(false)
  const heroRef = useRef(null)
  const paginationRef = useRef(null)
  const noResultsRef = useRef(null)
  const postsPerPage = 9

  const isPaginationInView = useInView(paginationRef, { once: true, amount: 0.2 })
  const isNoResultsInView = useInView(noResultsRef, { once: true, amount: 0.2 })

  // Extract unique tags from posts
  const allTags = ["All", ...Array.from(new Set(posts.flatMap((post) => post.tags)))]

  // Filter posts based on search term and active filter
  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.label.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesFilter = activeFilter === "All" || post.tags.includes(activeFilter)

    return matchesSearch && matchesFilter
  })

  const totalPages = Math.ceil(filteredPosts.length / postsPerPage)

  // Get current posts
  const indexOfLastPost = currentPage * postsPerPage
  const indexOfFirstPost = indexOfLastPost - postsPerPage
  const currentPosts = filteredPosts.slice(indexOfFirstPost, indexOfLastPost)

  // Change page
  const paginate = (pageNumber: number) => {
    if (pageNumber > 0 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber)
      // Scroll to top of posts section
      document.getElementById("posts-section")?.scrollIntoView({ behavior: "smooth" })
    }
  }

  // Ensure currentPage is valid when filteredPosts changes
  useEffect(() => {
    const newTotalPages = Math.ceil(filteredPosts.length / postsPerPage)
    if (currentPage > newTotalPages && newTotalPages > 0) {
      setCurrentPage(1)
    }
  }, [filteredPosts.length, currentPage, postsPerPage])

  // Reset to page 1 when filters change
  useEffect(() => {
    setCurrentPage(1)
  }, [searchTerm, activeFilter])

  // Add the no-scrollbar style to the document
  useEffect(() => {
    const styleElement = document.createElement("style")
    styleElement.textContent = noScrollbarStyle
    document.head.appendChild(styleElement)

    return () => {
      document.head.removeChild(styleElement)
    }
  }, [])

  return (
    <div className="min-h-screen bg-black overflow-hidden">
      {/* Hero Section with Parallax Effect */}
      <section ref={heroRef} className="relative w-full pt-[10vh] h-[60vh] md:h-[70vh] overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/80 to-[#0a0010] z-10" />

        {/* Background with parallax effect */}
        <div className="absolute inset-0 scale-110">
          <Image src="/placeholder.svg?height=1200&width=2000" alt="Blog Hero" fill priority className="object-cover" />
        </div>

        {/* Floating elements */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute inset-0 z-[5] pointer-events-none"
        >
          <motion.div
            animate={{
              y: [0, -15, 0],
              x: [0, 10, 0],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 6,
              ease: "easeInOut",
            }}
            className="absolute top-[20%] left-[15%]"
          >
            <div className="w-16 h-16 md:w-24 md:h-24 rounded-tl-[30px] rounded-br-[30px] bg-amber-600/30 backdrop-blur-sm" />
          </motion.div>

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
            className="absolute top-[30%] right-[20%]"
          >
            <div className="w-20 h-20 md:w-32 md:h-32 rounded-tl-[40px] rounded-br-[40px] border-2 border-orange-500/40 rotate-12" />
          </motion.div>

          <motion.div
            animate={{
              y: [0, -10, 0],
              rotate: [0, 5, 0],
            }}
            transition={{
              repeat: Number.POSITIVE_INFINITY,
              duration: 5,
              ease: "easeInOut",
              delay: 0.5,
            }}
            className="absolute bottom-[25%] left-[25%]"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 rounded-full bg-gradient-to-tr from-amber-600/40 to-orange-500/40 backdrop-blur-sm" />
          </motion.div>
        </motion.div>

        {/* Content */}
        <div className="relative z-20 h-full flex flex-col items-center justify-center px-4 text-center">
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
            className="text-4xl md:text-6xl font-bold text-white mb-6 max-w-4xl"
          >
            Nouveautés et{" "}
            <span className="relative inline-block">
              articles récents
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-amber-600 to-orange-500"></span>
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 max-w-2xl mb-8"
          >
            Découvrez nos derniers articles sur les photobooths et l'organisation d'événements au Maroc
          </motion.p>

          {/* Search bar */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="relative w-full max-w-xl"
          >
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un article..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-5 py-3 pl-12 pr-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-amber-500/50 transition-all"
              />
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-white/60" />
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-white/60 hover:text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </motion.div>
        </div>

        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-black to-transparent z-10" />
      </section>

      {/* Filter bar */}
      <section className="relative bg-black py-6 border-b border-white/10 z-20">
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-amber-500" />
            <span className="text-white font-medium hidden md:inline">Filtrer par:</span>
          </div>

          {/* Desktop filters */}
          <div className="hidden md:flex items-center gap-4 overflow-x-auto pb-2 no-scrollbar">
            {allTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all whitespace-nowrap
                  ${activeFilter === tag ? "bg-amber-600 text-white" : "bg-white/10 text-white/70 hover:bg-white/20"}`}
              >
                {tag}
              </button>
            ))}
          </div>

          {/* Mobile filter button */}
          <button
            className="md:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 text-white/80"
            onClick={() => setIsFilterOpen(!isFilterOpen)}
          >
            <span>{activeFilter}</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${isFilterOpen ? "rotate-90" : ""}`} />
          </button>
        </div>

        {/* Mobile filters dropdown */}
        <AnimatePresence>
          {isFilterOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden container mx-auto px-4 overflow-hidden"
            >
              <div className="py-4 grid grid-cols-2 gap-2">
                {allTags.map((tag) => (
                  <button
                    key={tag}
                    onClick={() => {
                      setActiveFilter(tag)
                      setIsFilterOpen(false)
                    }}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all
                      ${activeFilter === tag ? "bg-amber-600 text-white" : "bg-white/10 text-white/70"}`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* Blog Posts Grid */}
      <section id="posts-section" className="relative mx-auto px-4 sm:px-6 py-12 md:py-20 w-full max-w-[1400px]">
        {filteredPosts.length > 0 ? (
          <>
            <motion.div
              variants={staggerContainer}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
            >
              {currentPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </motion.div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 md:mt-16 flex justify-center items-center gap-2 md:gap-4 px-4">
                <motion.div
                  ref={paginationRef}
                  style={{
                    opacity: isPaginationInView ? 1 : 0,
                    transform: isPaginationInView ? "translateY(0px)" : "translateY(30px)",
                    transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1) 0.3s",
                  }}
                  className="flex items-center gap-4"
                >
                  {/* Previous button */}
                  <button
                    onClick={() => paginate(currentPage - 1)}
                    disabled={currentPage === 1}
                    className={`flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border ${
                      currentPage === 1
                        ? "bg-gray-800 text-gray-400 border-gray-700 cursor-not-allowed"
                        : "bg-amber-600/20 text-white border-amber-500/50 hover:bg-amber-600 hover:border-amber-500 transition-colors"
                    }`}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>

                  {/* Page numbers */}
                  <div className="flex items-center gap-2">
                    {Array.from({ length: totalPages }, (_, i) => {
                      // Show limited page numbers with ellipsis for better UX
                      if (
                        totalPages <= 5 ||
                        i === 0 ||
                        i === totalPages - 1 ||
                        (i >= currentPage - 2 && i <= currentPage + 0)
                      ) {
                        return (
                          <button
                            key={i + 1}
                            onClick={() => paginate(i + 1)}
                            className={`w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center transition-all border ${
                              currentPage === i + 1
                                ? "bg-amber-600 text-white border-amber-500 font-bold scale-110 shadow-lg shadow-amber-600/30"
                                : "bg-amber-600/10 text-white border-amber-500/30 hover:bg-amber-600/30 hover:border-amber-500/50"
                            }`}
                          >
                            {i + 1}
                          </button>
                        )
                      } else if (
                        (i === 1 && currentPage > 3) ||
                        (i === totalPages - 2 && currentPage < totalPages - 2)
                      ) {
                        return (
                          <span key={i} className="text-white/70 w-8 text-center">
                            ...
                          </span>
                        )
                      }
                      return null
                    })}
                  </div>

                  {/* Next button */}
                  <button
                    onClick={() => paginate(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className={`flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full border ${
                      currentPage === totalPages
                        ? "bg-gray-800 text-gray-400 border-gray-700 cursor-not-allowed"
                        : "bg-amber-600/20 text-white border-amber-500/50 hover:bg-amber-600 hover:border-amber-500 transition-colors"
                    }`}
                    aria-label="Next page"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </motion.div>
              </div>
            )}
          </>
        ) : (
          <div className="flex flex-col items-center justify-center py-20">
            <motion.div
              ref={noResultsRef}
              style={{
                opacity: isNoResultsInView ? 1 : 0,
                transform: isNoResultsInView ? "translateY(0px)" : "translateY(30px)",
                transition: "all 0.9s cubic-bezier(0.17, 0.55, 0.55, 1)",
              }}
              className="flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/10 flex items-center justify-center mb-6">
                <Search className="w-10 h-10 text-amber-500/70" />
              </div>
              <h3 className="text-2xl font-medium text-white mb-2">Aucun résultat trouvé</h3>
              <p className="text-white/70 mb-8 text-center max-w-md">
                Nous n'avons pas trouvé d'articles correspondant à votre recherche. Essayez avec d'autres termes.
              </p>
              <button
                onClick={() => {
                  setSearchTerm("")
                  setActiveFilter("All")
                }}
                className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white rounded-full transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </motion.div>
          </div>
        )}
      </section>
    </div>
  )
}
