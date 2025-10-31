"use client"

import { Code2, Smartphone, Cloud, Palette, Zap, Shield } from "lucide-react"
import { ScrollReveal } from "./scroll-reveal"

const services = [
  {
    icon: Code2,
    title: "Web Development",
    description:
      "Custom websites and web applications built with cutting-edge technology, speed, and security in mind.",
    features: ["Responsive Design", "SEO Optimized", "Fast & Secure"],
  },
  {
    icon: Smartphone,
    title: "Mobile Applications",
    description:
      "Cross-platform and native apps designed for sleek performance and seamless user experiences.",
    features: ["iOS & Android", "Push Notifications", "High Performance"],
  },
  {
    icon: Cloud,
    title: "Cloud Computing",
    description:
      "Cloud infrastructure, migration, and scalable solutions for your growing digital ecosystem.",
    features: ["Scalable", "Reliable", "Secure"],
  },
  {
    icon: Palette,
    title: "UI/UX Design",
    description:
      "Visually stunning and intuitive designs that blend creativity with functionality.",
    features: ["User-Centered", "Modern Aesthetics", "Interactive Prototypes"],
  },
  {
    icon: Zap,
    title: "SaaS Solutions",
    description:
      "Innovative SaaS platforms tailored to your business goals with modern tech stacks.",
    features: ["Cloud-Based", "Customizable", "Subscription Management"],
  },
  {
    icon: Shield,
    title: "Custom Software",
    description:
      "Bespoke software solutions crafted to solve your unique business challenges efficiently.",
    features: ["Tailored Solutions", "Enterprise-Ready", "Secure & Stable"],
  },
]

export default function Services() {
  return (
    <section
      id="services"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#1a1a1a] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,125,0,0.08),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
            Our <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">Services</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Empowering your ideas through innovation, technology, and creativity
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <ScrollReveal key={index} delay={index * 120}>
                <div className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-orange-400/50 hover:shadow-[0_0_30px_rgba(255,125,0,0.3)]">
                  <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-all duration-500 bg-gradient-to-br from-orange-500/40 to-pink-600/40" />

                  <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Icon size={28} />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                  <p className="text-gray-400 mb-4">{service.description}</p>

                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-gray-300 group-hover:text-gray-100 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  {/* Optional button */}
                  {/* <button className="relative w-full py-2.5 font-semibold text-white rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-[0_0_20px_rgba(255,125,0,0.4)] transition-all duration-300">
                    Learn More
                  </button> */}
                </div>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
