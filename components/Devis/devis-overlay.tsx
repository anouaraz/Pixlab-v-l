"use client"

import type React from "react"
import { useState } from "react"
import { photoBooths } from "@/constant/photoBooths"
import { sendEmail } from "@/lib/devis"
import DatePicker from "../Helper/DatePicker/DatePicker"

type DevisOverlayProps = {
  onClose: () => void
}

export default function DevisOverlay({ onClose }: DevisOverlayProps) {
  const [selectedBooths, setSelectedBooths] = useState<Array<{ id: string; name: string }>>([])
  const [formData, setFormData] = useState({
    clientType: "",
    fullName: "",
    email: "",
    phone: "",
    companyName: "",
    eventType: "",
    multiDay: "",
    startDate: "",
    endDate: "",
    guestCount: "",
    eventLocation: "",
    notes: "",
  })
  const [isLoading, setIsLoading] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<{ success: boolean; message: string } | null>(null)

  const handleSelectBooth = (booth: { id: string; name: string }) => {
    setSelectedBooths((prev) => {
      const isSelected = prev.some((selected) => selected.id === booth.id)
      if (isSelected) {
        return prev.filter((selected) => selected.id !== booth.id)
      } else {
        return [...prev, booth]
      }
    })
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleDateChange = (name: string) => (date: string) => {
    setFormData({ ...formData, [name]: date })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (selectedBooths.length === 0) {
      setSubmitStatus({ success: false, message: "Veuillez sélectionner au moins un totem interactif." })
      return
    }

    setIsLoading(true)
    setSubmitStatus(null)

    const formDataToSend = {
      ...formData,
      photoBooths: selectedBooths,
    }

    try {
      const response = await sendEmail(formDataToSend)
      setSubmitStatus({ success: response.success, message: response.message })
    } catch (error) {
      setSubmitStatus({ success: false, message: "Une erreur est survenue. Veuillez réessayer." })
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div
      className="fixed inset-0 bg-black bg-opacity-50 backdrop-blur-sm flex items-center justify-center z-[2000]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[2001]">
          <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-orange-500"></div>
        </div>
      )}
      {submitStatus && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-[2001]">
          <div className="bg-white rounded-lg p-8 max-w-md text-center">
            <div className={`text-4xl mb-4 ${submitStatus.success ? "text-orange-500" : "text-red-500"}`}>
              {submitStatus.success ? "✓" : "✗"}
            </div>
            <h2 className={`text-2xl font-bold mb-4 ${submitStatus.success ? "text-orange-500" : "text-red-500"}`}>
              {submitStatus.success ? "Succès" : "Erreur"}
            </h2>
            <p className="text-gray-700 mb-6">{submitStatus.message}</p>
            <button
              onClick={() => {
                setSubmitStatus(null)
                if (submitStatus.success) onClose()
              }}
              className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-6 py-2 rounded-full hover:from-amber-500 hover:to-orange-600 transition-all"
            >
              {submitStatus.success ? "Fermer" : "Réessayer"}
            </button>
          </div>
        </div>
      )}
      <div
        className="bg-white rounded-lg overflow-auto max-h-[90vh] w-[90%] max-w-4xl p-6 relative border border-orange-300/30 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="sticky top-4 float-right w-8 h-8 flex items-center justify-center rounded-full text-white bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-500 hover:to-orange-600 text-xl z-10 transition-colors"
        >
          ×
        </button>

        <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
          Demande de Devis
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="mb-4">
            <label htmlFor="clientType" className="block font-semibold text-black">
              Vous êtes ?
            </label>
            <select
              name="clientType"
              onChange={handleChange}
              required
              className="input-field w-[50%] p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
            >
              <option value="">Sélectionnez un type de client</option>
              <option value="particulier">Particulier</option>
              <option value="entreprise">Entreprise</option>
              <option value="association">Association</option>
            </select>
          </div>

          {formData.clientType && formData.clientType !== "particulier" && (
            <div className="mb-4">
              <label htmlFor="companyName" className="block font-semibold text-black">
                Nom de l&apos;entreprise
              </label>
              <input
                type="text"
                name="companyName"
                placeholder="Nom de l'entreprise"
                onChange={handleChange}
                required={formData.clientType !== "particulier"}
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>
          )}

          <div className="mb-4">
            <h3 className="font-semibold mb-2 text-center text-black">Choisissez votre Totem Interactif</h3>
            <div className="booth-selection grid grid-cols-2 md:grid-cols-3 gap-4">
              {photoBooths.map((booth) => {
                const isSelected = selectedBooths.some((selected) => selected.id === booth.id)
                return (
                  <div
                    key={booth.id}
                    className={`booth-item border rounded-lg p-2 cursor-pointer relative transition-all ${
                      isSelected
                        ? "border-orange-500 bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-md"
                        : "border-gray-300 hover:border-orange-300 hover:shadow-sm"
                    }`}
                    onClick={() => handleSelectBooth(booth)}
                  >
                    {isSelected && (
                      <div className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md">
                        <svg className="w-4 h-4 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                    )}
                    <img
                      src={booth.imageUrl || "/placeholder.svg"}
                      alt={booth.name}
                      className="w-full h-32 object-cover rounded-md"
                    />
                    <p className={`text-center mt-2 ${isSelected ? "text-white" : "text-black"}`}>{booth.name}</p>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-4">
            <h4 className="font-semibold text-sm text-black">Totems sélectionnés :</h4>
            <div className="flex flex-wrap gap-2 mt-2">
              {selectedBooths.map((booth) => (
                <div
                  key={booth.id}
                  className="bg-gradient-to-r from-amber-100 to-orange-100 text-orange-800 px-3 py-1 rounded-full text-sm flex items-center gap-2"
                >
                  {booth.name}
                  <button
                    onClick={(e) => {
                      e.preventDefault()
                      handleSelectBooth(booth)
                    }}
                    className="hover:text-orange-950"
                  >
                    ×
                  </button>
                </div>
              ))}
              {selectedBooths.length === 0 && <p className="text-sm text-black">Aucun totem sélectionné</p>}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label htmlFor="fullName" className="block font-semibold text-black">
                Nom
              </label>
              <input
                type="text"
                name="fullName"
                placeholder="Nom"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="email" className="block font-semibold text-black">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Email"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label htmlFor="phone" className="block font-semibold text-black">
                Téléphone
              </label>
              <input
                type="text"
                name="phone"
                placeholder="Téléphone"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="eventType" className="block font-semibold text-black">
                Type d&apos;événement
              </label>
              <select
                name="eventType"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              >
                <option value="">Sélectionner un type d&apos;événement</option>
                <option value="salon">Salon professionnel</option>
                <option value="commercial">Espace commercial</option>
                <option value="entreprise">Événement d'entreprise</option>
                <option value="musee">Musée</option>
                <option value="autre">Autre</option>
              </select>
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="multiDay" className="block font-semibold text-black">
              Votre événement dure plus d&apos;un jour ?
            </label>
            <select
              name="multiDay"
              onChange={handleChange}
              required
              className="input-field w-[50%] p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
            >
              <option value="">Sélectionner</option>
              <option value="oui">Oui</option>
              <option value="non">Non</option>
            </select>
          </div>

          {formData.multiDay && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4 [&_label]:text-black">
              <DatePicker
                name="startDate"
                label={formData.multiDay === "non" ? "Date d'événement" : "Date de début"}
                value={formData.startDate}
                onChange={handleDateChange("startDate")}
              />
              {formData.multiDay === "oui" && (
                <DatePicker
                  name="endDate"
                  label="Date de fin"
                  value={formData.endDate}
                  onChange={handleDateChange("endDate")}
                />
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="mb-4">
              <label htmlFor="guestCount" className="block font-semibold text-black">
                Nombre d&apos;invités
              </label>
              <input
                type="number"
                name="guestCount"
                placeholder="Nombre d'invités"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>

            <div className="mb-4">
              <label htmlFor="eventLocation" className="block font-semibold text-black">
                Lieu de l&apos;événement
              </label>
              <input
                type="text"
                name="eventLocation"
                placeholder="Lieu de l'événement"
                onChange={handleChange}
                required
                className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              />
            </div>
          </div>

          <div className="mb-4">
            <label htmlFor="notes" className="block font-semibold text-black">
              Notes supplémentaires
            </label>
            <textarea
              name="notes"
              placeholder="Notes supplémentaires"
              onChange={handleChange}
              className="input-field w-full p-3 border border-orange-200 focus:border-orange-400 focus:ring-2 focus:ring-orange-200 rounded-md text-black transition-all"
              rows={4}
            />
          </div>

          <button
            type="submit"
            className="bg-gradient-to-r from-amber-400 to-orange-500 text-white px-4 py-3 rounded-md hover:from-amber-500 hover:to-orange-600 transition-all w-full font-medium"
            disabled={isLoading}
          >
            {isLoading ? "Envoi en cours..." : "Demander un devis"}
          </button>
        </form>
      </div>
    </div>
  )
}
