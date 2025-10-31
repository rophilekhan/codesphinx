"use client"

import { Star } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc.",
    content:
      "Codesphinx redefined our digital ecosystem with flawless execution and creativity. The team's commitment to quality and innovation is unmatched.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Founder, Digital Solutions",
    content:
      "They exceeded every expectation — from design to development. Working with Codesphinx feels like having an in-house elite tech team.",
    rating: 5,
  },
  {
    name: "Emma Williams",
    role: "Product Manager, CloudTech",
    content:
      "A truly exceptional experience. Codesphinx brings ideas to life with precision and innovation. We’ll collaborate with them again for sure!",
    rating: 5,
  },
]

export default function Testimonials() {
  return (
    <section
      id="testimonials"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0b0b0b] via-[#111] to-[#1a1a1a] overflow-hidden"
    >
      {/* soft glowing radial background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,125,0,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
            Our{" "}
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">
              Happy Clients
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Real feedback from businesses that trust Codesphinx to deliver excellence
          </p>
        </ScrollReveal>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 150}>
              <div className="h-full flex flex-col justify-between glass p-8 rounded-2xl border border-white/10 hover:border-accent/40 backdrop-blur-lg bg-white/5 shadow-[0_0_20px_rgba(255,125,0,0.08)] hover:shadow-[0_0_25px_rgba(255,125,0,0.15)] transition-all duration-500 hover:-translate-y-2 hover:scale-[1.02] cursor-pointer">
                {/* Stars */}
                <div className="flex justify-center gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star
                      key={i}
                      size={18}
                      className="fill-orange-400 text-orange-400 group-hover:scale-110 transition-transform"
                    />
                  ))}
                </div>

                {/* Content */}
                <p className="text-gray-300 italic text-center leading-relaxed mb-6">
                  “{testimonial.content}”
                </p>

                {/* Client Info */}
                <div className="text-center">
                  <p className="font-semibold text-white text-lg">{testimonial.name}</p>
                  <p className="text-sm text-gray-400">{testimonial.role}</p>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
