"use client"

const products = [
  {
    name: "Enterprise Suite",
    description: "Complete business management platform with CRM, ERP, and analytics.",
    features: ["Real-time Analytics", "Team Collaboration", "Advanced Security"],
    price: "Custom",
  },
  {
    name: "E-Commerce Pro",
    description: "Powerful online store solution with inventory and payment integration.",
    features: ["Multi-channel Selling", "Inventory Management", "Payment Gateway"],
    price: "Custom",
  },
  {
    name: "Cloud Infrastructure",
    description: "Scalable cloud platform for hosting and managing your applications.",
    features: ["Auto-scaling", "CDN Integration", "99.9% Uptime"],
    price: "Custom",
  },
]

export default function Products() {
  return (
    <section id="products" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">
            Our <span className="gradient-text">Products</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">Ready-to-use solutions for your business</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="glass p-8 rounded-xl border border-accent/20 hover:border-accent/50 transition-all duration-300 hover:shadow-lg hover:shadow-accent/20 animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <h3 className="text-2xl font-bold mb-2">{product.name}</h3>
              <p className="text-muted-foreground mb-6">{product.description}</p>
              <ul className="space-y-2 mb-6">
                {product.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm">
                    <span className="w-1.5 h-1.5 bg-accent rounded-full" />
                    {feature}
                  </li>
                ))}
              </ul>
              <button className="w-full px-4 py-2 bg-accent text-primary rounded-lg font-semibold hover:bg-orange-500 transition-all duration-300">
                Learn More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
