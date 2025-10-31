"use client"

import type React from "react"
import { useState } from "react"
import { Mail, Phone, MapPin, Send } from "lucide-react"

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    console.log("Form submitted:", formData)
    setFormData({ name: "", email: "", subject: "", message: "" })
  }

  return (
    <section
      id="contact"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#1a1a1a] overflow-hidden"
    >
      {/* background glow effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,125,0,0.06),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
            Get in{" "}
            <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">
              Touch
            </span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Have a project in mind? Let’s collaborate and build something exceptional together.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-slide-up">
            {[
              {
                icon: <Mail className="h-6 w-6 text-orange-400" />,
                title: "Email",
                info: "contact.codesphinx@gmail.com",
              },
              {
                icon: <Phone className="h-6 w-6 text-orange-400" />,
                title: "Phone",
                info: "+92 331 2699111",
              },
              // {
              //   icon: <MapPin className="h-6 w-6 text-orange-400" />,
              //   title: "Location",
              //   info: "123 Tech Street, Silicon Valley, CA 94025",
              // },
            ].map((item, index) => (
              <div
                key={index}
                className="group border border-white/10 rounded-xl p-6 flex items-center gap-5 bg-white/5 backdrop-blur-xl hover:border-orange-400/40 hover:shadow-[0_0_25px_rgba(255,125,0,0.2)] transition-all duration-500"
              >
                <div className="flex items-center justify-center h-12 w-12 rounded-lg bg-gradient-to-br from-orange-500/10 to-pink-500/10">
                  {item.icon}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white mb-1">{item.title}</h3>
                  <p className="text-gray-400">{item.info}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Contact Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-6 bg-white/5 backdrop-blur-lg border border-white/10 p-8 rounded-2xl shadow-[0_0_15px_rgba(255,125,0,0.05)] hover:shadow-[0_0_25px_rgba(255,125,0,0.2)] transition-all duration-500 animate-slide-down"
          >
            {[
              { label: "Name", type: "text", name: "name", placeholder: "Your full name" },
              { label: "Email", type: "email", name: "email", placeholder: "your@email.com" },
              { label: "Subject", type: "text", name: "subject", placeholder: "Project inquiry" },
            ].map((field, index) => (
              <div key={index}>
                <label className="block text-sm font-medium text-gray-300 mb-2">{field.label}</label>
                <input
                  type={field.type}
                  name={field.name}
                  value={formData[field.name as keyof typeof formData]}
                  onChange={handleChange}
                  placeholder={field.placeholder}
                  className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 transition-all duration-300"
                  required
                />
              </div>
            ))}

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                placeholder="Tell us about your project..."
                className="w-full px-4 py-3 bg-black/40 border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-400/30 transition-all duration-300 resize-none"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-lg font-semibold hover:scale-105 transition-all duration-300 hover:shadow-[0_0_25px_rgba(255,125,0,0.4)] flex items-center justify-center gap-2 group"
            >
              Send Message
              <Send size={20} className="group-hover:translate-x-1 transition-transform duration-300" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
