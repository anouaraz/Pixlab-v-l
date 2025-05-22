"use server"

import { Resend } from "resend"

const resend = new Resend(process.env.RESEND_API_KEY)

// Define the form data type
type FormData = {
  fullName: string
  phone: string
  email: string
  eventType: string
  photoBooth: string
  eventDate: string
  message: string
}

export async function sendEmail(formData: FormData) {
  const { fullName, phone, email, eventType, photoBooth, eventDate, message } = formData

  // Validate that all fields are filled
  if (!fullName || !phone || !email || !eventType || !photoBooth || !eventDate || !message) {
    return { success: false, error: "All fields are required" }
  }

  try {
    const data = await resend.emails.send({
      from: "SelfieBox Contact Form <onboarding@resend.dev>",
      to: "leon.turnerrr1@gmail.com", // Replace with your email
      subject: "New Contact Form Submission",
      text: `
        Name: ${fullName}
        Phone: ${phone}
        Email: ${email}
        Event Type: ${eventType}
        Photo Booth: ${photoBooth}
        Event Date: ${eventDate}
        Message: ${message}
      `,
    })

    return { success: true, data }
  } catch (error) {
    console.error("Email sending error:", error)
    return { success: false, error: "Failed to send email" }
  }
}
