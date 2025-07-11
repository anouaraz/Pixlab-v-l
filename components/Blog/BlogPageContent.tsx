"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { Calendar, Tag, Clock, User, ArrowRight, Share2, Bookmark, Sparkles, Heart } from "lucide-react"
import axios from "axios"

interface Post {
  id: number
  main_image: string
  title: string
  content: string
  meta_description: string
  images_attachment: string
  tags: string
  slug: string
  author: string
  created_at: string
  updated_at?: string
}

interface BlogPageContentProps {
  post: Post
}

export default function BlogPageContent({ post }: BlogPageContentProps) {
  const [relatedPosts, setRelatedPosts] = useState<Post[]>([])
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const fetchRelatedPosts = async () => {
      try {
        const response = await axios.get("http://localhost/devproject/nexjsphpmysql/api2/")
        if (response.data && Array.isArray(response.data)) {
          const otherPosts = response.data
            .filter((p: Post) => p.id !== post.id)
            .sort(() => Math.random() - 0.5)
            .slice(0, 3)
          setRelatedPosts(otherPosts)
        }
      } catch (error) {
        console.error("Error fetching related posts:", error)
      } finally {
        setIsLoading(false)
      }
    }

    fetchRelatedPosts()
  }, [post.id])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("fr-FR", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const estimateReadingTime = (content: string) => {
    const wordsPerMinute = 200
    const wordCount = content.split(" ").length
    return Math.ceil(wordCount / wordsPerMinute)
  }

  const contentParagraphs = post.content.split("\n").filter((p) => p.trim().length > 0)
  const imageUrls = post.images_attachment ? post.images_attachment.split(",").filter((url) => url.trim()) : []

  return (
    <div className="min-h-screen bg-black">
      {/* Header - Keep as is */}
      <header className="relative h-screen overflow-hidden">
        {post.main_image && (
          <div className="absolute inset-0">
            <Image
              src={post.main_image || "/placeholder.svg"}
              alt={post.title}
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"></div>
          </div>
        )}

        <div className="absolute bottom-0 left-0 right-0 z-10 p-6 md:p-12 pb-20">
          <div className="w-[80%] mx-auto">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">{post.title}</h1>

            <div className="flex flex-wrap items-center gap-8 text-white/80 mb-6">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <time dateTime={post.created_at}>{formatDate(post.created_at)}</time>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>{estimateReadingTime(post.content)} min de lecture</span>
              </div>
              <div className="flex items-center gap-2">
                <User className="w-5 h-5" />
                <span>{post.author || "PixLab"}</span>
              </div>
            </div>

            {post.tags && (
              <div className="flex flex-wrap gap-3">
                {post.tags.split(",").map((tag, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-4 py-2 bg-orange-500/20 backdrop-blur-sm text-orange-300 text-sm rounded-full border border-orange-500/30 font-medium"
                  >
                    <Tag className="w-3 h-3" />
                    {tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      {/* BASIC CONTENT - NO STYLING */}
      <main className="bg-black py-16">
        <div className="w-[80%] mx-auto max-w-4xl">
          {/* Simple content paragraphs */}
          {contentParagraphs.map((paragraph, index) => (
            <p key={index} className="text-white text-lg leading-relaxed mb-6">
              {paragraph}
            </p>
          ))}

          {/* Simple images */}
          {imageUrls.length > 0 && (
            <div className="my-12 space-y-8">
              {imageUrls.map((imageUrl, index) => (
                <div key={index} className="relative h-96 w-full">
                  <Image
                    src={imageUrl || "/placeholder.svg"}
                    alt={`Image ${index + 1}`}
                    fill
                    className="object-cover rounded-lg"
                  />
                </div>
              ))}
            </div>
          )}

          {/* Simple action buttons */}
          <div className="flex items-center justify-center gap-4 mt-16 pt-8 border-t border-gray-800">
            <button className="flex items-center gap-2 px-6 py-3 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition-colors">
              <Heart className="w-4 h-4" />
              J'aime
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
              <Bookmark className="w-4 h-4" />
              Sauvegarder
            </button>
            <button className="flex items-center gap-2 px-6 py-3 bg-gray-800 hover:bg-gray-700 text-white rounded-lg transition-colors">
              <Share2 className="w-4 h-4" />
              Partager
            </button>
          </div>
        </div>
      </main>

      {/* ORIGINAL RELATED ARTICLES DESIGN */}
      <section className="relative bg-gradient-to-b from-black to-gray-900/50 py-20">
        <div className="w-[80%] mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-orange-500/10 rounded-full border border-orange-500/20 mb-6">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <span className="text-orange-300 text-sm font-medium">À découvrir</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Autres articles</h2>
            <p className="text-lg text-white/70 max-w-2xl mx-auto">
              Continuez votre exploration avec ces articles sélectionnés
            </p>
          </div>

          {isLoading ? (
            /* Loading State */
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[...Array(3)].map((_, index) => (
                <div key={index} className="animate-pulse">
                  <div className="bg-gray-800/30 rounded-2xl overflow-hidden">
                    <div className="bg-gray-700/50 h-64"></div>
                    <div className="p-6 space-y-4">
                      <div className="h-4 bg-gray-700/50 rounded w-3/4"></div>
                      <div className="h-3 bg-gray-700/30 rounded w-1/2"></div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : relatedPosts.length > 0 ? (
            <>
              {/* Articles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
                {relatedPosts.map((relatedPost) => (
                  <Link key={relatedPost.id} href={`/blog/${relatedPost.slug}`} className="group">
                    <article className="bg-white/5 backdrop-blur-sm rounded-2xl overflow-hidden border border-white/10 hover:border-orange-500/30 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-xl hover:shadow-orange-500/10">
                      {/* Image */}
                      <div className="relative h-64 overflow-hidden">
                        <Image
                          src={relatedPost.main_image || "/placeholder.svg?height=256&width=400"}
                          alt={relatedPost.title}
                          fill
                          className="object-cover group-hover:scale-110 transition-transform duration-700"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <h3 className="text-white font-bold text-xl mb-3 group-hover:text-orange-400 transition-colors line-clamp-2 leading-tight">
                          {relatedPost.title}
                        </h3>

                        {/* Meta */}
                        <div className="flex items-center justify-between text-sm text-white/50 mb-4">
                          <time dateTime={relatedPost.created_at}>{formatDate(relatedPost.created_at)}</time>
                          <span>{estimateReadingTime(relatedPost.content)} min</span>
                        </div>

                        {/* Tags */}
                        {relatedPost.tags && (
                          <div className="flex flex-wrap gap-2 mb-4">
                            {relatedPost.tags
                              .split(",")
                              .slice(0, 2)
                              .map((tag, tagIndex) => (
                                <span
                                  key={tagIndex}
                                  className="px-3 py-1 bg-orange-500/20 text-orange-300 text-xs rounded-full border border-orange-500/30"
                                >
                                  {tag.trim()}
                                </span>
                              ))}
                          </div>
                        )}

                        {/* Read More */}
                        <div className="flex items-center justify-between">
                          <span className="text-orange-400 font-medium group-hover:text-orange-300 transition-colors">
                            Lire l'article
                          </span>
                          <ArrowRight className="w-5 h-5 text-orange-400 group-hover:text-orange-300 group-hover:translate-x-1 transition-all duration-300" />
                        </div>
                      </div>
                    </article>
                  </Link>
                ))}
              </div>

              {/* View All Button */}
              <div className="text-center">
                <Link
                  href="/blog"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-gradient-to-r from-orange-500/20 to-orange-600/20 hover:from-orange-500/30 hover:to-orange-600/30 text-orange-300 font-semibold rounded-full border border-orange-500/30 hover:border-orange-500/50 transition-all duration-300 hover:shadow-lg hover:shadow-orange-500/25"
                >
                  Voir tous les articles
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </div>
            </>
          ) : (
            /* No Articles */
            <div className="text-center py-16">
              <p className="text-white/60 text-lg">Aucun autre article disponible.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
