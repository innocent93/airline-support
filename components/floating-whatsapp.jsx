"use client"

import { MessageCircle } from "lucide-react"

export function FloatingWhatsapp() {
  const handleWhatsApp = () => {
    const message = "Hello SkyEase! I need assistance with my flight or services."
    const whatsappUrl = `https://api.whatsapp.com/send/?phone=2347065904257&text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, "_blank")
  }

  return (
    <button
      onClick={handleWhatsApp}
      className="
        fixed bottom-6 right-6 
        bg-green-600 hover:bg-green-700
        text-white rounded-full
        w-14 h-14 flex items-center justify-center
        shadow-xl
        animate-bounce
        transition transform hover:scale-110
        z-50
      "
    >
      <MessageCircle className="w-7 h-7" />
    </button>
  )
}
