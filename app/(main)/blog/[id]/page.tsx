import BlogPostPage from "@/components/Blog/BlogPostPage"
import { posts } from "@/constant/posts"
import type { Metadata } from "next"

export default async function BlogPost({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const postId = Number(id)
  const post = posts.find((p) => p.id === postId)

  if (!post) {
    return <div className="text-center text-white py-20">Article non trouvé</div>
  }

  return <BlogPostPage post={post} />
}

export async function generateStaticParams() {
  return posts.map((post) => ({
    id: post.id.toString(),
  }))
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params
  const postId = Number(id)
  const post = posts.find((p) => p.id === postId)

  return {
    title: post?.metaTitle || post?.label || "Article de Blog",
    description: post?.metaDescription || post?.excerpt || "Description de l'article",
    openGraph: {
      title: post?.metaTitle || post?.label || "Article de Blog",
      description: post?.metaDescription || post?.excerpt || "Description de l'article",
      images: post?.img ? [{ url: post.img }] : undefined,
    },
  }
}
