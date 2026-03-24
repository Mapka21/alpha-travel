"use client"

import { Plane, Hotel, Package, UserCheck, Headphones } from "lucide-react"

const services = [
  {
    icon: Plane,
    title: "Flights",
    description: "Find the best deals on domestic and international flights with our extensive airline partnerships.",
  },
  {
    icon: Hotel,
    title: "Hotels",
    description: "Book premium accommodations from luxury resorts to cozy boutique hotels worldwide.",
  },
  {
    icon: Package,
    title: "Vacation Packages",
    description: "All-inclusive packages that combine flights, hotels, and activities for the ultimate getaway.",
  },
  {
    icon: UserCheck,
    title: "Personalized Planning",
    description: "Custom itineraries crafted by our expert travel consultants to match your preferences.",
  },
  {
    icon: Headphones,
    title: "Travel Assistance",
    description: "24/7 support throughout your journey for peace of mind wherever you travel.",
  },
]

export function Services() {
  return (
    <section className="py-20 px-4 bg-[#0a2540]">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Our Services
          </h2>
          <p className="text-white/70 max-w-2xl mx-auto">
            Everything you need for a perfect trip, all in one place
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.title}
              className="group bg-white/5 backdrop-blur-sm rounded-lg p-8 transition-all duration-300 hover:bg-white/10 hover:shadow-xl border border-white/10"
            >
              <div className="w-14 h-14 bg-[#f5b841] rounded-lg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-[#0a2540]" />
              </div>
              <h3 className="text-xl font-semibold text-white mb-3">
                {service.title}
              </h3>
              <p className="text-white/70 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
