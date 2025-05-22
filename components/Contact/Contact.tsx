"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { sendEmail } from "@/lib/actions"
import { Phone, Mail, MapPin, Monitor, Calendar, MessageSquare, Users, LayoutGrid } from "lucide-react"
import { useForm } from "react-hook-form"
import { photoBooths } from "@/constant/photoBooths"

// Define the form data type
type FormData = {
  fullName: string
  phone: string
  email: string
  eventType: string
  eventDate: string
  photoBooth: string
  message: string
}

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle")

  // Initialize react-hook-form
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

  useEffect(() => {
    if (submitStatus === "success" || submitStatus === "error") {
      const timer = setTimeout(() => setSubmitStatus("idle"), 5000)
      return () => clearTimeout(timer)
    }
  }, [submitStatus])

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

  return (
    <div className="min-h-screen bg-black relative">
      {/* Background Elements */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="fixed right-0 top-20 h-96 w-96 rounded-full bg-orange-500 blur-3xl"
      />
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.1 }}
        transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, repeatType: "reverse" }}
        className="fixed left-0 top-40 h-96 w-96 rounded-full bg-amber-400 blur-3xl"
      />

      {/* Animated particles */}
      <div className="absolute inset-0 z-20 opacity-20">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-amber-300"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
              opacity: Math.random() * 0.5 + 0.3,
            }}
            animate={{
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%", Math.random() * 100 + "%"],
            }}
            transition={{
              duration: 15 + Math.random() * 20,
              repeat: Number.POSITIVE_INFINITY,
              ease: "linear",
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 py-16 relative z-30">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto mt-[10vh]">
          {/* Left - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Contacte-nous pour ton{" "}
              <span className="bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
                totem interactif
              </span>
            </h1>
            <p className="text-gray-300 text-lg">
              Peu importe l&apos;événement que tu planifies, nos totems interactifs apporteront une expérience unique:
            </p>
            <p className="text-gray-400">
              Salons professionnels, espaces commerciaux, musées, événements corporate, showrooms, etc.
            </p>

            <div className="space-y-6">
              {[
                {
                  Icon: Phone,
                  title: "APPELLE-NOUS",
                  info: "06 61 96 65 71",
                  gradient: "from-amber-400 to-orange-500",
                },
                {
                  Icon: Mail,
                  title: "OU ÉCRIS-NOUS",
                  info: "hello@pixlab.ma",
                  gradient: "from-orange-500 to-amber-400",
                },
                {
                  Icon: MapPin,
                  title: "REND-NOUS VISITE",
                  info: "Suivez le son des éclats de rire à travers le Maroc",
                  gradient: "from-amber-400 to-orange-500",
                },
              ].map(({ Icon, title, info, gradient }, index) => (
                <motion.div
                  key={index}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{ x: 5 }}
                >
                  <div
                    className={`flex items-center justify-center w-12 h-12 bg-gradient-to-r ${gradient} rounded-full shrink-0`}
                  >
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className={`text-xl font-bold bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>
                      {title}
                    </h3>
                    <p className="text-gray-300">{info}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right - Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-lg rounded-lg shadow-lg p-8 border border-orange-400/20 relative z-40"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Découvrez nos solutions interactives !</h2>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              {[
                {
                  name: "fullName",
                  label: "Nom complet",
                  type: "text",
                  placeholder: "Jean Lambert",
                  icon: <Users className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "phone",
                  label: "Numéro de téléphone",
                  type: "tel",
                  placeholder: "+33 1 23 45 67 89",
                  icon: <Phone className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "email",
                  label: "Adresse e-mail",
                  type: "email",
                  placeholder: "Jean@example.com",
                  icon: <Mail className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "eventDate",
                  label: "Date de l'événement",
                  type: "date",
                  icon: <Calendar className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "eventType",
                  label: "Type d'événement",
                  type: "select",
                  options: ["Anniversaire", "Mariage", "Association", "Autre"],
                  icon: <LayoutGrid className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "photoBooth",
                  label: "Type de totem",
                  type: "select",
                  options: photoBooths.map((booth) => booth.name),
                  icon: <Monitor className="w-5 h-5 text-amber-400" />,
                },
                {
                  name: "message",
                  label: "Message",
                  type: "textarea",
                  placeholder: "Votre message ici...",
                  icon: <MessageSquare className="w-5 h-5 text-amber-400" />,
                },
              ].map((field, index) => (
                <motion.div
                  key={field.name}
                  className="relative"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
                >
                  <label htmlFor={field.name} className="block text-sm font-medium text-gray-200 capitalize mb-1">
                    {field.label}
                  </label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      {field.icon}
                    </div>

                    {field.type === "textarea" ? (
                      <textarea
                        id={field.name}
                        {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                        className="pl-10 block w-full px-3 py-2 bg-white bg-opacity-5 border border-orange-400/30 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 group-hover:border-orange-400"
                        placeholder={field.placeholder}
                        rows={4}
                      />
                    ) : field.type === "select" ? (
                      <select
                        id={field.name}
                        {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                        className="pl-10 block w-full px-3 py-2 bg-white bg-opacity-5 border border-orange-400/30 rounded-md text-white focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 group-hover:border-orange-400"
                      >
                        <option value="">Sélectionnez une option</option>
                        {field.options?.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <input
                        type={field.type}
                        id={field.name}
                        {...register(field.name as keyof FormData, { required: "Ce champ ne peut pas être vide" })}
                        className="pl-10 block w-full px-3 py-2 bg-white bg-opacity-5 border border-orange-400/30 rounded-md text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all duration-300 group-hover:border-orange-400"
                        placeholder={field.placeholder}
                      />
                    )}
                  </div>

                  {/* Display error message */}
                  {errors[field.name as keyof FormData] && (
                    <p className="text-sm text-red-500 mt-1">{errors[field.name as keyof FormData]?.message}</p>
                  )}
                </motion.div>
              ))}

              <motion.button
                type="submit"
                disabled={isSubmitting}
                className="w-full flex justify-center py-3 px-4 rounded-md text-white bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 disabled:opacity-50 transition-all duration-300 relative overflow-hidden group"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <span className="absolute inset-0 w-full h-full">
                  <span className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500" />
                  <motion.span
                    className="absolute inset-0 bg-gradient-to-r from-amber-400/20 to-transparent"
                    initial={{ x: "-100%" }}
                    animate={{ x: "100%" }}
                    transition={{ duration: 1.5, repeat: Number.POSITIVE_INFINITY }}
                  />
                </span>
                <span className="relative z-10 text-lg">{isSubmitting ? "Envoi en cours..." : "Envoyer"}</span>
              </motion.button>

              {/* Success/Error Message Below Button */}
              {submitStatus !== "idle" && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`mt-4 p-3 rounded-md text-center ${
                    submitStatus === "success"
                      ? "text-green-500 bg-green-900 bg-opacity-20"
                      : "text-red-500 bg-red-900 bg-opacity-20"
                  }`}
                >
                  {submitStatus === "success"
                    ? "✅ Email envoyé avec succès !"
                    : "❌ Une erreur s'est produite. Réessayez plus tard."}
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
