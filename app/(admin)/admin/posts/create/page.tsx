"use client"

import { useState, useRef, type ChangeEvent, type FormEvent } from "react"
import axios from "axios"
import NextLink from "next/link"
import { ArrowLeft, Upload } from "lucide-react"
import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Heading from "@tiptap/extension-heading"
import Image from "@tiptap/extension-image"
import TipTapLink from "@tiptap/extension-link"
import TextAlign from "@tiptap/extension-text-align"
import Underline from "@tiptap/extension-underline"

// Define the interface for our form inputs
interface FormInputs {
  title: string
  excerpt: string
  content: string
  img: string
  date: string
  tags: string
  url: string
  [key: string]: string // Index signature to allow dynamic property access
}

const MenuBar = ({ editor }: { editor: any }) => {
  if (!editor) {
    return null
  }

  return (
    <div className="border-b border-pink-500/30 p-2 flex flex-wrap gap-1 bg-black/70">
      <button
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={`p-2 rounded ${editor.isActive("bold") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Bold
      </button>
      <button
        onClick={() => editor.chain().focus().toggleItalic().run()}
        className={`p-2 rounded ${editor.isActive("italic") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Italic
      </button>
      <button
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={`p-2 rounded ${editor.isActive("underline") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Underline
      </button>
      <button
        onClick={() => editor.chain().focus().setParagraph().run()}
        className={`p-2 rounded ${editor.isActive("paragraph") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Paragraph
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
        className={`p-2 rounded ${editor.isActive("heading", { level: 2 }) ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        H2
      </button>
      <button
        onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
        className={`p-2 rounded ${editor.isActive("heading", { level: 3 }) ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        H3
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={`p-2 rounded ${editor.isActive("bulletList") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Bullet List
      </button>
      <button
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={`p-2 rounded ${editor.isActive("orderedList") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Ordered List
      </button>
      <button
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
        className={`p-2 rounded ${editor.isActive("blockquote") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Blockquote
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
        className={`p-2 rounded ${editor.isActive({ textAlign: "left" }) ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Left
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
        className={`p-2 rounded ${editor.isActive({ textAlign: "center" }) ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Center
      </button>
      <button
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
        className={`p-2 rounded ${editor.isActive({ textAlign: "right" }) ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Right
      </button>
      <button
        onClick={() => {
          const url = window.prompt("Enter the URL")
          if (url) {
            editor.chain().focus().setLink({ href: url }).run()
          }
        }}
        className={`p-2 rounded ${editor.isActive("link") ? "bg-pink-900/50 text-pink-300" : "bg-black/30 text-gray-300 hover:bg-pink-900/30"}`}
      >
        Link
      </button>
      <button
        onClick={() => {
          const url = window.prompt("Enter the image URL")
          if (url) {
            editor.chain().focus().setImage({ src: url }).run()
          }
        }}
        className="p-2 rounded bg-black/30 text-gray-300 hover:bg-pink-900/30"
      >
        Image
      </button>
    </div>
  )
}

const CreatePost = () => {
  const [inputs, setInputs] = useState<FormInputs>({
    title: "",
    excerpt: "",
    content: "",
    img: "",
    date: new Date().toISOString().split("T")[0], // Default to today's date
    tags: "",
    url: "",
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const editor = useEditor({
    extensions: [
      StarterKit,
      Heading.configure({
        levels: [1, 2, 3, 4, 5, 6],
      }),
      Image,
      TipTapLink,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Underline,
    ],
    content: "",
    onUpdate: ({ editor }) => {
      setInputs((values) => ({ ...values, content: editor.getHTML() }))
    },
  })

  // Handle text input changes
  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const name = event.target.name
    const value = event.target.value
    setInputs((values) => ({ ...values, [name]: value }))
  }

  // Handle image upload (this is just storing the URL, not actual file upload)
  const handleImageChange = (event: ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      const file = event.target.files[0]
      const imageUrl = URL.createObjectURL(file)
      setPreviewImage(imageUrl)

      // In a real implementation, you would upload the file to a server and get a URL back
      // For now, we'll just use a placeholder URL
      setInputs((values) => ({ ...values, img: imageUrl }))

      // In production, you would do something like:
      // const formData = new FormData()
      // formData.append('file', file)
      // axios.post('your-upload-endpoint', formData).then(response => {
      //   setInputs(values => ({ ...values, img: response.data.url }))
      // })
    }
  }

  // Handle form submission
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setIsSubmitting(true)

    axios
      .post("http://localhost/devproject/nexjsphpmysql/api2/", inputs)
      .then((response) => {
        console.log(response)
        window.location.href = "/admin/posts"
      })
      .catch((error) => {
        console.error("Error adding post:", error)
        setIsSubmitting(false)
      })
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-pink-600/20 to-purple-800/20 blur-3xl pointer-events-none" />

        <div className="relative px-6 py-20 max-w-7xl mx-auto">
          <NextLink
            href="/admin/posts"
            className="inline-flex items-center text-pink-400 hover:text-pink-300 mb-6 transition-colors"
          >
            <ArrowLeft size={16} className="mr-2" /> Back to posts
          </NextLink>

          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-pink-400 bg-clip-text text-transparent mb-6">
              Create New Post
            </h1>

            <div className="rounded-xl overflow-hidden border border-pink-500/20 bg-black/40 backdrop-blur-sm shadow-xl shadow-pink-900/10 p-6">
              <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  {/* Title */}
                  <div className="col-span-2">
                    <label htmlFor="title" className="block text-sm font-medium text-pink-300 mb-2">
                      Title
                    </label>
                    <input
                      type="text"
                      name="title"
                      id="title"
                      className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                      placeholder="Enter post title..."
                      onChange={handleChange}
                      value={inputs.title}
                      required
                    />
                  </div>

                  {/* URL Slug */}
                  <div>
                    <label htmlFor="url" className="block text-sm font-medium text-pink-300 mb-2">
                      URL Slug
                    </label>
                    <input
                      type="text"
                      name="url"
                      id="url"
                      className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                      placeholder="post-url-slug"
                      onChange={handleChange}
                      value={inputs.url}
                    />
                  </div>

                  {/* Date */}
                  <div>
                    <label htmlFor="date" className="block text-sm font-medium text-pink-300 mb-2">
                      Publication Date
                    </label>
                    <input
                      type="date"
                      name="date"
                      id="date"
                      className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                      onChange={handleChange}
                      value={inputs.date}
                      required
                    />
                  </div>

                  {/* Tags */}
                  <div className="col-span-2">
                    <label htmlFor="tags" className="block text-sm font-medium text-pink-300 mb-2">
                      Tags (comma separated)
                    </label>
                    <input
                      type="text"
                      name="tags"
                      id="tags"
                      className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                      placeholder="tag1, tag2, tag3"
                      onChange={handleChange}
                      value={inputs.tags}
                    />
                  </div>

                  {/* Excerpt */}
                  <div className="col-span-2">
                    <label htmlFor="excerpt" className="block text-sm font-medium text-pink-300 mb-2">
                      Excerpt
                    </label>
                    <textarea
                      name="excerpt"
                      id="excerpt"
                      rows={3}
                      className="w-full px-4 py-3 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                      placeholder="Brief summary of the post..."
                      onChange={handleChange}
                      value={inputs.excerpt}
                      required
                    />
                  </div>

                  {/* Featured Image */}
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-pink-300 mb-2">Featured Image</label>
                    <div className="flex items-center space-x-4">
                      <button
                        type="button"
                        onClick={() => fileInputRef.current?.click()}
                        className="px-4 py-2 bg-pink-900/50 hover:bg-pink-800/50 text-pink-300 rounded-lg transition-colors flex items-center"
                      >
                        <Upload size={16} className="mr-2" /> Upload Image
                      </button>
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleImageChange}
                        accept="image/*"
                        className="hidden"
                      />
                      <input
                        type="text"
                        name="img"
                        placeholder="Or enter image URL..."
                        className="flex-1 px-4 py-2 bg-black/50 border border-pink-500/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500/50 text-white"
                        onChange={handleChange}
                        value={inputs.img}
                      />
                    </div>
                    {previewImage && (
                      <div className="mt-4 relative w-40 h-40 rounded-md overflow-hidden border border-pink-500/30">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={previewImage || "/placeholder.svg"}
                          alt="Preview"
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  {/* Content - Rich Text Editor */}
                  <div className="col-span-2">
                    <label className="block text-sm font-medium text-pink-300 mb-2">Content</label>
                    <div className="bg-black/50 border border-pink-500/30 rounded-lg overflow-hidden">
                      <MenuBar editor={editor} />
                      <EditorContent
                        editor={editor}
                        className="prose prose-invert max-w-none p-4 min-h-[300px] focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end mt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-3 bg-gradient-to-r from-pink-500 to-pink-700 rounded-lg font-medium text-white hover:shadow-lg hover:shadow-pink-500/30 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? "Creating Post..." : "Create Post"}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CreatePost
