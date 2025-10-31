"use client"

import { ScrollReveal } from "./scroll-reveal"
import { Sparkles } from "lucide-react"

export default function About() {
  const stats = [
    { value: "50+", label: "Projects" },
    { value: "5+", label: "Team Members" },
    { value: "3+", label: "Years Experience" },
  ]

  return (
    <section
      id="about"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] via-[#111] to-[#1a1a1a] overflow-hidden"
    >
      {/* Decorative Glows */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gradient-to-br from-orange-500/20 to-pink-500/10 blur-3xl rounded-full animate-float" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gradient-to-br from-accent/20 to-secondary/10 blur-3xl rounded-full animate-float delay-700" />

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <div>
              <h2 className="text-4xl sm:text-5xl font-extrabold mb-6 leading-tight text-white">
                About <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">Codesphinx</span>
              </h2>

              <p className="text-lg text-gray-400 leading-relaxed mb-4">
                We are a passionate team of <span className="text-orange-400 font-semibold">innovators</span> and{" "}
                <span className="text-pink-500 font-semibold">creators</span> driven to turn ambitious ideas into
                cutting-edge digital realities. At <span className="text-accent font-semibold">Codesphinx</span>, technology is crafted with precision, creativity, and purpose.
              </p>

              <p className="text-lg text-gray-400 leading-relaxed mb-10">
                From startups to enterprises, we help brands thrive through intelligent design, modern development, and next-gen innovation that solves the riddles of the digital world.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                  <ScrollReveal key={idx} delay={idx * 100}>
                    <div className="glass rounded-2xl p-6 text-center backdrop-blur-md hover:scale-105 hover:shadow-lg hover:shadow-orange-500/20 transition-all duration-500">
                      <div className="text-3xl sm:text-4xl font-extrabold gradient-text">{stat.value}</div>
                      <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right Visual */}
          <ScrollReveal delay={200}>
            <div className="relative flex justify-center items-center h-[420px]">
              {/* Glow Layers */}
              <div className="absolute w-72 h-72 bg-gradient-to-tr from-orange-500/30 to-pink-500/20 rounded-full blur-3xl animate-pulse-slow" />
              <div className="absolute w-96 h-96 bg-gradient-to-br from-accent/10 to-secondary/10 rounded-full blur-2xl" />

              {/* Floating Card */}
              <div className="relative glass border border-accent/20 backdrop-blur-xl p-10 rounded-3xl shadow-xl hover:shadow-2xl hover:scale-105 transition-transform duration-500 animate-fade-in">
                <div className="flex flex-col items-center justify-center text-center space-y-4">
                  <div className="p-5 rounded-full bg-gradient-to-br from-orange-500 to-pink-500 shadow-lg animate-bounce-slow">
                    <Sparkles size={40} className="text-white" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">Innovation at the Core</h3>
                  <p className="text-gray-400 max-w-xs">
                    We fuse creativity with logic to build digital experiences that captivate, perform, and inspire.
                  </p>
                </div>

                {/* Floating Gradient Orbs */}
                <div className="absolute -top-5 -left-5 w-16 h-16 bg-orange-500/30 blur-2xl rounded-full animate-float" />
                <div className="absolute -bottom-5 -right-5 w-20 h-20 bg-pink-500/30 blur-2xl rounded-full animate-float delay-700" />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
