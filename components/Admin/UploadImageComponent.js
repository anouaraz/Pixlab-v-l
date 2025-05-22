"use client"
import axios from "axios"
import React from "react"

const UploadImageComponent = ({ onImageUploaded, productName = "", isGallery = false }) => {
  const [data, setData] = React.useState({
    selectedFile: "",
    responseArray: "",
    loading: false,
  })
  const [imgUrl, setImgUrl] = React.useState("")
  const [error, setError] = React.useState("")

  const handleInputChange = (event) => {
    if (!event.target.files || event.target.files.length === 0) return

    console.log("File selected:", event.target.files[0].name)
    setData({ ...data, loading: true })
    setError("")

    const [imgData] = event.target.files
    const info = new FormData()
    info.append("file", imgData)

    // Add product name and gallery flag if provided
    if (productName) {
      info.append("productName", productName)
      info.append("isGallery", isGallery ? "true" : "false")
    }

    // Log the API path to verify it's correct
    console.log("API Path:", `${process.env.NEXT_PUBLIC_API_PATH}uploadedImage.php`)

    axios
      .post(`${process.env.NEXT_PUBLIC_API_PATH}uploadedImage.php`, info, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then(({ data }) => {
        console.log("Image upload response:", data)

        if (data && data[0] && data[0].url) {
          setData({ ...data, responseArray: data, loading: false })
          setImgUrl(data[0].url)

          // Call the callback function if provided
          if (onImageUploaded) {
            console.log("Setting image URL in parent:", data[0].url)
            onImageUploaded(data[0].url)
          }
        } else {
          setError("Invalid response from server")
          setData({ ...data, loading: false })
        }

        resetFile()
      })
      .catch((error) => {
        console.error("Upload failed:", error)
        setError("Upload failed: " + (error.message || "Unknown error"))
        setData({ ...data, loading: false })
      })
  }

  function resetFile() {
    const fileInput = document.querySelector('input[type="file"]')
    if (fileInput) fileInput.value = null
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h4>Upload Image</h4>
      <div style={{ marginTop: "25px" }}>
        <input type="file" onChange={handleInputChange} accept="image/*" />
        {data.loading && <p>Uploading...</p>}
        {error && <p style={{ color: "red" }}>{error}</p>}
        {imgUrl && (
          <div>
            <img
              decoding="async"
              src={imgUrl || "/placeholder.svg"}
              alt="Uploaded Preview"
              style={{ maxWidth: "100%", marginTop: "10px", maxHeight: "200px" }}
            />
            <p style={{ fontSize: "12px", marginTop: "5px" }}>Image URL: {imgUrl}</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default UploadImageComponent
