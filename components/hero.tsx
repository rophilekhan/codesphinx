"use client"

import { useEffect, useRef } from "react"
import { ArrowRight } from "lucide-react"
import { AnimatedBackground } from "./animated-background"

export default function Hero({ scrollY }: { scrollY: number }) {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (textRef.current) {
      textRef.current.style.transform = `translateY(${scrollY * 0.5}px)`
    }
  }, [scrollY])

  const handleConsultClick = () => {
    const contactSection = document.getElementById("contact")
    if (contactSection) contactSection.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#1a1a1a]"
    >
      <AnimatedBackground />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-1" />

      {/* Main Content */}
      <div ref={textRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Welcome Tag */}
        <div className="animate-slide-down mb-6">
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent text-sm font-semibold shadow-sm animate-pulse-slow">
            Welcome to Codesphinx
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold mb-6 leading-tight">
          <span className="gradient-text block">
            {Array.from("Solving the Riddles").map((char, i) => (
              <span
                key={i}
                className="inline-block"
                style={{
                  animation: `float3d 3s ease-in-out infinite`,
                  animationDelay: `${i * 0.05}s`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
          <span className="text-white block mt-2">
            {Array.from("of Digital Innovation").map((char, i) => (
              <span
                key={i}
                className="inline-block"
                style={{
                  animation: `float3d 3s ease-in-out infinite`,
                  animationDelay: `${i * 0.05 + 0.5}s`,
                }}
              >
                {char === " " ? "\u00A0" : char}
              </span>
            ))}
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg sm:text-xl text-gray-400 mb-12 max-w-2xl mx-auto animate-fade-in">
          Partner with us to transform your vision into reality. Cutting-edge solutions crafted for the modern digital era.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center animate-slide-up">
          <button
            onClick={handleConsultClick}
            className="px-10 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-full font-semibold hover:shadow-lg hover:shadow-orange-500/30 transition-all duration-300 hover:scale-105 flex items-center gap-2 group"
          >
            Consult Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>

          {/* <button className="px-10 py-4 border border-gray-700 text-gray-300 rounded-full font-semibold hover:bg-gray-800/30 hover:text-white transition-all duration-300 hover:scale-105">
            Learn More
          </button> */}
        </div>

        {/* Floating Gradient Orbs */}
        <div className="absolute top-20 left-10 w-28 h-28 bg-gradient-to-br from-orange-500/20 to-pink-500/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-24 right-16 w-40 h-40 bg-gradient-to-tr from-accent/20 to-secondary/10 rounded-full blur-3xl animate-float delay-700" />
        <div className="absolute top-1/2 right-20 w-28 h-28 bg-gradient-to-br from-orange-400/10 to-pink-500/10 rounded-full blur-3xl animate-float delay-500" />

        {/* Optional small particles for premium feel */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 15 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1.5 h-1.5 rounded-full bg-orange-500/40 animate-pulse"
              style={{
                top: `${Math.random() * 100}%`,
                left: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
