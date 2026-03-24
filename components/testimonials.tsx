"use client"

import { Quote } from "lucide-react"

const testimonials = [
  {
    name: "Sarah Johnson",
    review:
      "Alpha Travel made our honeymoon absolutely perfect. Every detail was taken care of, and we could just relax and enjoy. Highly recommended!",
  },
  {
    name: "Michael Chen",
    review:
      "I've used many travel agencies, but none compare to Alpha Travel. Their personalized service and attention to detail is unmatched.",
  },
  {
    name: "Emma Rodriguez",
    review:
      "From booking to landing back home, the experience was seamless. The team was responsive and helpful throughout our entire trip.",
  },
]

export function Testimonials() {
  return (
    <section className="py-20 px-4 bg-secondary">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold text-[#0a2540] mb-4">
            What Our Travelers Say
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Real experiences from our happy customers around the world
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <Quote className="w-10 h-10 text-[#f5b841] mb-4" />
              <p className="text-muted-foreground leading-relaxed mb-6">
                {`"${testimonial.review}"`}
              </p>
              <div className="border-t border-border pt-4">
                <p className="font-semibold text-[#0a2540]">{testimonial.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
