"use client"

import { ScrollReveal } from "./scroll-reveal"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <ScrollReveal>
            <h2 className="text-4xl sm:text-5xl font-bold mb-6">
              About <span className="gradient-text">Codesphinx</span>
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              We are a team of innovative developers, designers, and strategists dedicated to solving complex digital
              challenges. With years of experience in the tech industry, we've helped hundreds of companies transform
              their digital presence.
            </p>
            <p className="text-lg text-muted-foreground mb-8">
              Our mission is to bridge the gap between imagination and reality, creating solutions that not only meet
              today's needs but anticipate tomorrow's opportunities.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { value: "500+", label: "Projects" },
                { value: "50+", label: "Team Members" },
                { value: "10+", label: "Years Experience" },
              ].map((stat, idx) => (
                <ScrollReveal key={idx} delay={idx * 100}>
                  <div className="glass p-4 rounded-lg text-center hover:scale-110 transition-transform">
                    <div className="text-3xl font-bold gradient-text">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </ScrollReveal>
              ))}
            </div>
          </ScrollReveal>

          <ScrollReveal delay={200}>
            <div className="relative h-96">
              <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-secondary/20 rounded-2xl blur-2xl" />
              <div className="absolute inset-0 glass rounded-2xl border border-accent/20 flex items-center justify-center hover:scale-105 transition-transform duration-300 animate-rotate-3d">
                <div className="text-center">
                  <div className="text-6xl mb-4 animate-bounce">🔮</div>
                  <p className="text-accent font-semibold">Innovation at Core</p>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
