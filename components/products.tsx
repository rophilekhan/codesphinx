"use client"

import { ShoppingCart, Cloud, Layers } from "lucide-react"

const products = [
  {
    icon: Layers,
    name: "Enterprise Suite",
    description: "Complete business management platform with CRM, ERP, and analytics.",
    features: ["Real-time Analytics", "Team Collaboration", "Advanced Security"],
    price: "Custom",
  },
  {
    icon: ShoppingCart,
    name: "E-Commerce Pro",
    description: "Powerful online store solution with inventory and payment integration.",
    features: ["Multi-channel Selling", "Inventory Management", "Payment Gateway"],
    price: "Custom",
  },
  {
    icon: Cloud,
    name: "Cloud Infrastructure",
    description: "Scalable cloud platform for hosting and managing your applications.",
    features: ["Auto-scaling", "CDN Integration", "99.9% Uptime"],
    price: "Custom",
  },
]

export default function Products() {
  return (
    <section
      id="products"
      className="relative py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0a0a0a] via-[#121212] to-[#1a1a1a] overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,125,0,0.08),transparent_70%)]" />
      <div className="max-w-6xl mx-auto relative z-10">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-extrabold mb-4 text-white">
            Our <span className="bg-gradient-to-r from-orange-400 to-pink-500 text-transparent bg-clip-text">Products</span>
          </h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Ready-to-use, scalable, and innovative business solutions
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => {
            const Icon = product.icon
            return (
              <div
                key={index}
                className="group relative p-8 rounded-2xl border border-white/10 bg-white/5 backdrop-blur-xl transition-all duration-500 hover:-translate-y-3 hover:border-orange-400/50 hover:shadow-[0_0_30px_rgba(255,125,0,0.3)]"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-all duration-500 bg-gradient-to-br from-orange-500/40 to-pink-600/40" />

                <div className="mb-6 flex items-center justify-center w-16 h-16 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 text-white shadow-lg group-hover:scale-110 transition-transform">
                  <Icon size={28} />
                </div>

                <h3 className="text-2xl font-bold text-white mb-3">{product.name}</h3>
                <p className="text-gray-400 mb-6">{product.description}</p>

                <ul className="space-y-2 mb-8">
                  {product.features.map((feature, i) => (
                    <li
                      key={i}
                      className="flex items-center gap-2 text-sm text-gray-300 group-hover:text-gray-100 transition-colors"
                    >
                      <span className="w-1.5 h-1.5 bg-gradient-to-r from-orange-400 to-pink-500 rounded-full" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* <button className="relative w-full py-2.5 font-semibold text-white rounded-lg bg-gradient-to-r from-orange-500 to-pink-500 hover:shadow-[0_0_20px_rgba(255,125,0,0.4)] transition-all duration-300">
                  Learn More
                </button> */}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
