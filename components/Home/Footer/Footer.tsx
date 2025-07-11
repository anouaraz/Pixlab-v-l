"use client"

import { Facebook, Instagram, Youtube, PhoneIcon as WhatsApp } from "lucide-react"
import Link from "next/link"
import { products } from "@/constant/constant"
import { useState, useEffect } from "react"
import { useForm } from "react-hook-form"
import { sendEmail } from "@/lib/actions"
import { photoBooths } from "@/constant/photoBooths"
import { motion } from "framer-motion"

type FormData = {
  fullName: string
  phone: string
  email: string
  eventType: string
  eventDate: string
  photoBooth: string
  message: string
}

export default function Footer() {
  const firstHalf = products.slice(0, 9)
  const secondHalf = products.slice(9, 18)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      fullName: "",
      phone: "",
      email: "",
      eventType: "",
      eventDate: "",
      photoBooth: "",
      message: "",
    },
  })

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    setSubmitStatus("idle")

    const result = await sendEmail(data)

    if (result.success) {
      setSubmitStatus("success")
      reset()
    } else {
      setSubmitStatus("error")
    }

    setIsSubmitting(false)
  }

  useEffect(() => {
    if (submitStatus === "success" || submitStatus === "error") {
      const timer = setTimeout(() => setSubmitStatus("idle"), 5000)
      return () => clearTimeout(timer)
    }
  }, [submitStatus])

  return (
    <footer className="bg-gradient-to-b from-black to-black text-white pt-16 pb-8 relative overflow-hidden">
      {/* Background elements matching gallery page */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wNSkiLz48L3N2Zz4=')] opacity-50" />

      {/* Gradient orbs - matching gallery page */}
      <div className="absolute top-0 right-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-orange-500/15 blur-[100px]" />
      <div className="absolute bottom-0 left-0 w-[250px] sm:w-[350px] md:w-[500px] h-[250px] sm:h-[350px] md:h-[500px] rounded-full bg-amber-500/10 blur-[100px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] md:w-[800px] h-[400px] sm:h-[600px] md:h-[800px] rounded-full bg-orange-500/5 blur-[120px]" />

      {/* Top border elements */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-white/10 z-10"></div>
      <div className="absolute top-0 left-0 right-0 mx-auto w-[30%] h-[2px] bg-orange-500 z-10"></div>

      <div className="w-[90%] mx-auto px-4 relative z-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {/* Column 1 - Logo and Contact */}
          <div className="space-y-6 text-center md:text-left">
            <div className="flex flex-col items-center md:items-start">
              <motion.h1
                className="text-sm lg:text-base xl:text-xl text-white font-bold relative"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
              >
                PIXLAB
                <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-orange-500 via-yellow-400 to-green-500"></span>
              </motion.h1>
              <p className="text-xs text-orange-500 mt-1">L'IMMERSION DIGITALE</p>
            </div>
            <div className="space-y-4 text-gray-400">
              <p>Des questions ? Contactez-nous</p>
              <p>Lundi – Vendredi 9h à 22h</p>
              <p>Samedi 10h à 21h</p>
              <p>Dimanche 11h à 19h</p>

              <div className="space-y-2 text-lg py-8 border-y border-gray-600 text-white">
                <p className="font-semibold text-orange-500 mb-4">Appelez-Nous :</p>
                <a href="tel:07518139993" className="block hover:text-orange-500 transition-colors">
                  07518 139993
                </a>
                <a href="tel:08004101613" className="block hover:text-orange-500 transition-colors">
                  0800 410 1613
                </a>
              </div>

              <Link href="/Contact">
                <motion.p
                  className="px-6 py-2 rounded-full mt-4 text-center w-full relative overflow-hidden group"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                >
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-700 via-orange-600 to-yellow-600"></span>
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-orange-700 via-orange-600 to-yellow-600"
                    style={{
                      backgroundSize: "200% 100%",
                      backgroundPosition: "0% 0%",
                    }}
                    animate={{
                      backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                    }}
                    transition={{
                      duration: 3,
                      repeat: Number.POSITIVE_INFINITY,
                      ease: "easeInOut",
                    }}
                  />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="absolute inset-0 bg-gradient-to-r from-orange-700 to-yellow-600 opacity-70"></span>
                  </span>
                  <span className="relative z-10 text-white">Contactez Nous</span>
                </motion.p>
              </Link>
            
            </div>
          </div>

          {/* Column 2 - Products List 1 */}
          <div>
            <h3 className="text-lg text-white uppercase font-bold mb-4 text-center md:text-left relative inline-block">
              PIXLAB
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500"></span>
            </h3>
            <ul className="space-y-6 text-center md:text-left">
              {firstHalf.map((product) => (
                <li key={product.id}>
                  <Link href={product.url}>
                    <span className="hover:text-orange-500 cursor-pointer transition-colors">{product.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Products List 2 */}
          <div>
            <h3 className="text-lg text-white uppercase font-bold mb-4 text-center md:text-left relative inline-block">
              PIXLAB
              <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-orange-500"></span>
            </h3>
            <ul className="space-y-6 text-center md:text-left">
              {secondHalf.map((product) => (
                <li key={product.id}>
                  <Link href={product.url}>
                    <span className="hover:text-orange-500 cursor-pointer transition-colors">{product.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Quote Form */}
          <div className="lg:col-span-2 relative">
            <h3 className="text-xl font-semibold mb-6 text-center">
              Obtenez un devis instantané et vérifiez la disponibilité
            </h3>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 max-w-xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Nom complet:</label>
                  <input
                    {...register("fullName", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                    placeholder="Entrez votre nom complet"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Téléphone:</label>
                  <input
                    {...register("phone", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                    placeholder="Entrez votre numéro de téléphone"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Email:</label>
                  <input
                    {...register("email", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                    placeholder="Entrez votre email"
                  />
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Date de l'événement:</label>
                  <input
                    type="date"
                    {...register("eventDate", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Type d'événement:</label>
                  <select
                    {...register("eventType", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  >
                    <option value="">Sélectionnez le type d'événement</option>
                    <option value="Anniversaire">Anniversaire</option>
                    <option value="Mariage">Mariage</option>
                    <option value="Association">Association</option>
                    <option value="Gala">Gala</option>
                    <option value="Autre">Autre</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Type de Borne:</label>
                  <select
                    {...register("photoBooth", { required: "Ce champ est obligatoire" })}
                    className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  >
                    <option value="">Sélectionnez votre borne</option>
                    {photoBooths.map((booth) => (
                      <option key={booth.name} value={booth.name}>
                        {booth.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="text-sm text-gray-400 block mb-2">Message:</label>
                <textarea
                  {...register("message", { required: "Ce champ est obligatoire" })}
                  className="w-full px-3 py-2 bg-white text-black rounded-md focus:outline-none focus:ring-2 focus:ring-orange-500 transition-all"
                  rows={4}
                  placeholder="Votre message ici..."
                />
              </div>

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3 rounded-md disabled:opacity-50 relative overflow-hidden group"
                whileHover={{ scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="absolute inset-0 bg-gradient-to-r from-orange-700 via-orange-600 to-yellow-600"></span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-orange-700 via-orange-600 to-yellow-600"
                  style={{
                    backgroundSize: "200% 100%",
                    backgroundPosition: "0% 0%",
                  }}
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 0%", "0% 0%"],
                  }}
                  transition={{
                    duration: 3,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "easeInOut",
                  }}
                />
                <span className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <span className="absolute inset-0 bg-gradient-to-r from-orange-700 to-yellow-600 opacity-70"></span>
                </span>
                <span className="relative z-10 flex items-center justify-center text-white">
                  {isSubmitting ? "Envoi en cours..." : "Envoyer"}
                  <motion.svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-5 w-0 ml-0 transition-all duration-300 group-hover:w-5 group-hover:ml-2"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    initial={{ x: -5, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 0.2, delay: 0.1 }}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </motion.svg>
                </span>
              </motion.button>

              {submitStatus !== "idle" && (
                <div
                  className={`mt-4 p-3 rounded-md text-center ${
                    submitStatus === "success"
                      ? "text-green-500 bg-green-900 bg-opacity-20"
                      : "text-red-500 bg-red-900 bg-opacity-20"
                  }`}
                >
                  {submitStatus === "success"
                    ? "✅ Email envoyé avec succès!"
                    : "❌ Une erreur s'est produite. Veuillez réessayer plus tard."}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 pt-8 border-t border-gray-800 text-center md:text-left">
          <div className="grid grid-cols-1 md:grid-cols-2 items-center">
            <div className="text-sm text-gray-400">
              © 2023 PIXLAB MAROC. TOUS DROITS RÉSERVÉS.
              <br />
              PIXLAB MAROC
              <br />
              SIÈGE SOCIAL : APPT 6, 221 RÉSIDENCE OUM KALTHOUM, RABAT 10000
            </div>
            <div className="text-sm text-gray-400 flex flex-wrap items-center justify-center md:justify-between gap-2">
              <a href="/conditions-generales" className="hover:text-orange-500 transition-colors">
                CONDITIONS GÉNÉRALES
              </a>
              <span>|</span>
              <a href="/conditions-utilisations" className="hover:text-orange-500 transition-colors">
                CONDITIONS D'UTILISATION DU SITE WEB
              </a>
              <span>|</span>
              <a href="/confidentialite" className="hover:text-orange-500 transition-colors">
                CONFIDENTIALITÉ
              </a>
            </div>
          </div>
          <div className="flex justify-center md:justify-end gap-4 mt-4">
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <Facebook className="w-6 h-6 hover:text-orange-500 cursor-pointer transition-colors" />
            </Link>
            <Link href="https://www.instagram.com/selfieboxmorocco/" target="_blank" rel="noopener noreferrer">
              <Instagram className="w-6 h-6 hover:text-orange-500 cursor-pointer transition-colors" />
            </Link>
            <Link href="https://www.youtube.com/@SelfieBox-Maroc" target="_blank" rel="noopener noreferrer">
              <Youtube className="w-6 h-6 hover:text-orange-500 cursor-pointer transition-colors" />
            </Link>
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <WhatsApp className="w-6 h-6 hover:text-orange-500 cursor-pointer transition-colors" />
            </Link>
          </div>
        </div>

        {/* Location Links */}
        <div className="mt-8 text-sm text-gray-400 space-y-4">
          <div className="flex flex-wrap gap-2 items-center justify-center py-8">
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de borne photo Rabat</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de borne photo au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Borne photo PIXLAB pour événements au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de borne au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de cabine photo au Maroc</p>
            </Link>
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de selfie box au Maroc</p>
            </Link>
            |
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">Location de miroir magique au Maroc</p>
            </Link>
            <Link href="/Nos-Bornes">
              <p className="hover:text-orange-500 transition-colors">
                Location de cabine photo pour anniversaire au Maroc
              </p>
            </Link>
          </div>
          <div className="flex items-center justify-center flex-wrap gap-4">
            <p>
              Nous proposons la location de bornes photo à travers tout le Maroc, offrant un service professionnel et
              fiable, où que vous soyez.
            </p>
            <Link href="/Nos-Bornes">
              <p className="text-orange-500 hover:underline">Explorer tous nos locations!</p>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
