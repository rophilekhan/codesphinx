"use client"

import { ScrollReveal } from "./scroll-reveal"

const portfolioItems = [
  {
    title: "FinTech Platform",
    category: "Web Development",
    description: "Secure financial management platform with real-time transactions.",
    image: "/fintech-dashboard.jpg",
  },
  {
    title: "Mobile Banking App",
    category: "Mobile App",
    description: "User-friendly banking application with advanced security features.",
    image: "/mobile-banking-app.jpg",
  },
  {
    title: "E-Commerce Platform",
    category: "Full Stack",
    description: "Scalable online marketplace with millions of daily transactions.",
    image: "/ecommerce-platform.jpg",
  },
  {
    title: "Analytics Dashboard",
    category: "Data Visualization",
    description: "Real-time business intelligence and analytics platform.",
    image: "/analytics-dashboard.png",
  },
  {
    title: "SaaS Management",
    category: "SaaS",
    description: "Complete subscription management and billing system.",
    image: "/saas-management.jpg",
  },
  {
    title: "Cloud Infrastructure",
    category: "DevOps",
    description: "Enterprise-grade cloud infrastructure and deployment platform.",
    image: "/cloud-infrastructure.jpg",
  },
]

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <ScrollReveal className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Portfolio</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Showcase of our latest and greatest projects
          </p>
        </ScrollReveal>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {portfolioItems.map((item, index) => (
            <ScrollReveal key={index} delay={index * 100}>
              <div className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-xl mb-4 h-64">
                  <img
                    src={item.image || "/placeholder.svg"}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                    <div>
                      <p className="text-accent text-sm font-semibold">{item.category}</p>
                      <p className="text-white font-bold">{item.title}</p>
                    </div>
                  </div>
                </div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm">{item.description}</p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
