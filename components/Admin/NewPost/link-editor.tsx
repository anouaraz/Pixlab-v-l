"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { LinkIcon, X } from "lucide-react"

interface LinkEditorProps {
  onLinkAdded: (url: string, text: string) => void
  onCancel: () => void
  initialText?: string
}

export default function LinkEditor({ onLinkAdded, onCancel, initialText = "" }: LinkEditorProps) {
  const [url, setUrl] = useState("https://")
  const [text, setText] = useState(initialText)
  const urlInputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    // Focus the URL input when the component mounts
    urlInputRef.current?.focus()
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Basic URL validation
    if (!url || url === "https://") {
      alert("Please enter a valid URL")
      return
    }

    // If no text is provided, use the URL as text
    const linkText = text.trim() || url

    onLinkAdded(url, linkText)
  }

  return (
    <div className="p-4 bg-gray-900 border border-pink-500/30 rounded-lg shadow-lg">
      <div className="flex justify-between items-center mb-3">
        <h3 className="text-sm font-medium text-pink-300">Insert Link</h3>
        <button onClick={onCancel} className="text-gray-400 hover:text-white">
          <X size={16} />
        </button>
      </div>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label htmlFor="url" className="block text-xs text-pink-300/70 mb-1">
            URL
          </label>
          <input
            ref={urlInputRef}
            type="url"
            id="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            className="w-full px-3 py-2 bg-black/50 border border-pink-500/30 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500/50 text-white text-sm"
            placeholder="https://example.com"
          />
        </div>

        <div>
          <label htmlFor="text" className="block text-xs text-pink-300/70 mb-1">
            Text (optional)
          </label>
          <input
            type="text"
            id="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            className="w-full px-3 py-2 bg-black/50 border border-pink-500/30 rounded-md focus:outline-none focus:ring-1 focus:ring-pink-500/50 text-white text-sm"
            placeholder="Link text"
          />
        </div>

        <div className="flex justify-end space-x-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-3 py-1.5 bg-gray-800 hover:bg-gray-700 rounded text-xs text-white"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-3 py-1.5 bg-pink-600 hover:bg-pink-500 rounded text-xs text-white flex items-center"
          >
            <LinkIcon size={12} className="mr-1" /> Add Link
          </button>
        </div>
      </form>
    </div>
  )
}
