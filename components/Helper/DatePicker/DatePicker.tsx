"use client"

import type React from "react"
import { useState, useEffect } from "react"
import { ChevronLeft, ChevronRight, Calendar, ChevronDown, ChevronUp } from "lucide-react"

interface DatePickerProps {
  onChange: (date: string) => void
  value: string
  label: string
  name: string
}

const DatePicker: React.FC<DatePickerProps> = ({ onChange, value, label, name }) => {
  const [currentDate, setCurrentDate] = useState(new Date())
  const [selectedDate, setSelectedDate] = useState<Date | null>(value ? new Date(value) : null)
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    if (value) {
      setSelectedDate(new Date(value))
    }
  }, [value])

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate()
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay()

  const months = [
    "Janvier",
    "Février",
    "Mars",
    "Avril",
    "Mai",
    "Juin",
    "Juillet",
    "Août",
    "Septembre",
    "Octobre",
    "Novembre",
    "Décembre",
  ]

  const handlePrevMonth = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent form submission
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))
  }

  const handleNextMonth = (e: React.MouseEvent) => {
    e.preventDefault() // Prevent form submission
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))
  }

  const handleDateClick = (day: number) => {
    const newDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
    if (newDate >= new Date()) {
      setSelectedDate(newDate)
      onChange(newDate.toISOString().split("T")[0])
      setIsOpen(false)
    }
  }

  const renderCalendar = () => {
    const calendar = []
    const today = new Date()

    for (let i = 0; i < firstDayOfMonth; i++) {
      calendar.push(<div key={`empty-${i}`} className="p-2"></div>)
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day)
      const isSelected = selectedDate && date.toDateString() === selectedDate.toDateString()
      const isPast = date < today
      calendar.push(
        <button
          key={day}
          onClick={() => handleDateClick(day)}
          disabled={isPast}
          className={`p-2 rounded-full w-10 h-10 flex items-center justify-center transition-all ${
            isSelected
              ? "bg-gradient-to-r from-amber-400 to-orange-500 text-white shadow-sm"
              : isPast
                ? "text-gray-400 cursor-not-allowed"
                : "text-black hover:bg-gradient-to-r hover:from-amber-100 hover:to-orange-100"
          }`}
        >
          {day}
        </button>,
      )
    }

    return calendar
  }

  return (
    <div className="mb-4 relative">
      <label htmlFor={name} className="block font-semibold mb-2 text-black">
        {label}
      </label>
      <div
        className="border border-orange-200 rounded-md p-3 flex items-center cursor-pointer text-black hover:border-orange-300 transition-all"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Calendar className="mr-2 text-orange-500" size={20} />
        <span className="flex-grow">
          {selectedDate ? selectedDate.toLocaleDateString("fr-FR") : "Sélectionner une date"}
        </span>
        {isOpen ? (
          <ChevronUp className="transition-transform duration-200 text-orange-500" size={20} />
        ) : (
          <ChevronDown className="transition-transform duration-200 text-orange-500" size={20} />
        )}
      </div>
      {isOpen && (
        <div className="absolute z-10 mt-2 bg-white border border-orange-200 rounded-md shadow-lg p-4 w-[300px]">
          <div className="flex justify-between items-center mb-4">
            <button
              onClick={handlePrevMonth}
              className="p-1 rounded-full hover:bg-amber-100 text-orange-500 transition-colors"
            >
              <ChevronLeft size={24} />
            </button>
            <h3 className="text-lg font-semibold bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">
              {months[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h3>
            <button
              onClick={handleNextMonth}
              className="p-1 rounded-full hover:bg-amber-100 text-orange-500 transition-colors"
            >
              <ChevronRight size={24} />
            </button>
          </div>
          <div className="grid grid-cols-7 gap-1">
            {["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"].map((day) => (
              <div key={day} className="text-center font-semibold text-orange-400 text-sm">
                {day}
              </div>
            ))}
            {renderCalendar()}
          </div>
        </div>
      )}
    </div>
  )
}

export default DatePicker
