"use client"

import { Code2, Smartphone, Cloud, Palette, Zap, Shield } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Custom websites and web applications built with cutting-edge technology, speed, and security in mind.",
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform and native apps designed for sleek performance and seamless user experiences.",
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Cloud infrastructure, migration, and scalable solutions for your growing digital ecosystem.",
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Visually stunning and intuitive designs that blend creativity with functionality.",
  },
  {
    icon: Zap,
    title: "SaaS Solutions",
    description:
      "Innovative SaaS platforms tailored to your business goals with modern tech stacks.",
  },
  {
    icon: Shield,
    title: "Custom Software",
    description:
      "Bespoke software solutions crafted to solve your unique business challenges efficiently.",
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#1a1a1a] overflow-hidden"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,125,0,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
            Our <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">Services</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Empowering your ideas through innovation, technology, and creativity
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <ScrollReveal key={index} delay={index * 120}>
                <div className="group relative overflow-hidden rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_25px_rgba(255,125,0,0.2)] transition-all duration-500 hover:-translate-y-3 cursor-pointer">
                  <div className="relative p-8">
                    <div className="mb-5 inline-block p-4 rounded-xl bg-accent/10 group-hover:bg-accent/20 transition-colors duration-500">
                      <Icon className="w-7 h-7 text-accent group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">{service.title}</h3>
                    <p className="text-gray-400 text-sm">{service.description}</p>
                  </div>

                  {/* Glow overlay on hover */}
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-br from-accent/20 via-transparent to-secondary/20 blur-xl" />
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
