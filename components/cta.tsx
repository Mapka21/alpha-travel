"use client"

import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

export function CTA() {
  return (
    <section className="py-20 px-4 bg-[#f5b841]">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] mb-6">
          Ready for your next trip?
        </h2>
        <p className="text-[#0a2540]/80 text-lg mb-10 max-w-2xl mx-auto">
          Let us help you plan the perfect getaway. Contact us today and start your journey!
        </p>
        <Button
          size="lg"
          className="bg-[#0a2540] text-white hover:bg-[#0a2540]/90 font-semibold px-10 py-6 text-lg rounded-lg shadow-lg transition-all duration-300 hover:scale-105"
        >
          <MessageCircle className="w-5 h-5 mr-2" />
          Contact via WhatsApp
        </Button>
      </div>
    </section>
  )
}
