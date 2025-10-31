"use client"

import { Github, Linkedin, Twitter, Facebook } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative bg-[#0a0a0a] py-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* subtle radial glow background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(255,125,0,0.05),transparent_70%)] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-4 mb-4">
              {/* <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">C</span>
              </div> */}
              <div className="flex items-center gap-4 mb-4">
  {/* Logo Image */}
  <img
    src="/logo.png"   // <- replace with your logo path
    alt="Codesphinx Logo"
    className="w-12 h-12 object-cover rounded-lg"
  />

  {/* Company Name */}
  {/* <span className="font-bold text-white text-lg">
    Codesphinx
  </span> */}
</div>

            </div>
            <p className="text-sm text-gray-400">
              Solving the riddles of digital innovation
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold mb-4 text-white">Services</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["Web Development", "Mobile Apps", "Cloud Solutions", "UI/UX Design"].map((service, i) => (
                <li key={i}>
                  <a
                    href="#"
                    className="hover:text-orange-400 transition-colors duration-300"
                  >
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-bold mb-4 text-white">Company</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              {["About Us", "Portfolio", "Contact"].map((link, i) => (
                <li key={i}>
                  <a
                    href={`#${link.toLowerCase().replace(" ", "")}`}
                    className="hover:text-orange-400 transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-bold mb-4 text-white">Follow Us</h4>
            <div className="flex gap-4">
              {[ Facebook].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-gradient-to-br from-orange-500 to-pink-500 transition-all duration-300"
                >
                  <Icon className="text-white" size={20} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-sm text-gray-500">
          <p>
            &copy; {currentYear} Codesphinx. All rights reserved. | Solving the Riddles of Digital Innovation
          </p>
        </div>
      </div>
    </footer>
  )
}
