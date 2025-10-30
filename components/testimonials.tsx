"use client"

import { Star } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

const testimonials = [
  {
    name: "Sarah Johnson",
    role: "CEO, TechStart Inc",
    content:
      "Codesphinx transformed our entire digital infrastructure. Their team is professional, innovative, and truly understands our business needs.",
    rating: 5,
    image: "/professional-headshot.jpg",
  },
  {
    name: "Michael Chen",
    role: "Founder, Digital Solutions",
    content:
      "Working with Codesphinx was a game-changer. They delivered our project on time and exceeded all expectations.",
    rating: 5,
    image: "/professional-headshot.jpg",
  },
  {
    name: "Emma Williams",
    role: "Product Manager, CloudTech",
    content:
      "The quality of their work is exceptional. They are responsive, creative, and truly invested in our success.",
    rating: 5,
    image: "/professional-headshot.jpg",
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/5">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Client <span className="gradient-text">Reviews</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">What our satisfied clients have to say</p>
        </ScrollReveal>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="glass p-8 rounded-xl border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 hover:scale-105 hover:-translate-y-2">
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={16} className="fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.content}"</p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image || "/placeholder.svg"}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
