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

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <AnimatedBackground />

      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background z-1" />

      {/* Content */}
      <div ref={textRef} className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-slide-down mb-6">
          <span className="inline-block px-4 py-2 bg-accent/10 border border-accent/30 rounded-full text-accent text-sm font-semibold">
            Welcome to Codesphinx
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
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

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in">
          Partner with us and experience the power of seamless technology. We transform your vision into reality with
          cutting-edge solutions.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
          <button className="px-8 py-4 bg-accent text-primary rounded-full font-semibold hover:bg-orange-500 transition-all duration-300 hover:shadow-lg hover:shadow-accent/50 flex items-center justify-center gap-2 group hover:scale-105">
            Consult Now
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </button>
          <button className="px-8 py-4 border border-accent/50 text-accent rounded-full font-semibold hover:bg-accent/10 transition-all duration-300 hover:scale-105">
            Learn More
          </button>
        </div>

        <div className="absolute top-20 left-10 w-20 h-20 bg-accent/10 rounded-full blur-3xl animate-float" />
        <div
          className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/20 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-1/2 right-20 w-24 h-24 bg-accent/5 rounded-full blur-3xl animate-float"
          style={{ animationDelay: "2s" }}
        />
      </div>
    </section>
  )
}
