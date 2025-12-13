"use client"

import { useState } from "react"
import { Menu, X, Shield, MapPin } from "lucide-react"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50 backdrop-blur-md bg-white/95">
      <div className="max-w-6xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="/" className="flex items-center gap-3 group">
            <div className="relative">
              <Shield className="h-8 w-8 text-[#006C70] group-hover:scale-110 transition-transform duration-300" />
              <MapPin className="h-4 w-4 text-[#E6B325] absolute -bottom-1 -right-1 group-hover:scale-125 transition-transform duration-300" />
            </div>
            <span className="text-2xl font-extrabold text-[#006C70] group-hover:text-[#009879] transition-colors duration-300">
              CivicAccess
            </span>
          </a>

          <div className="hidden md:flex items-center gap-6">
            <a href="/" className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300">
              Home
            </a>
            <a
              href="/services"
              className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300"
            >
              Services
            </a>
            <a
              href="/representatives"
              className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300"
            >
              Representatives
            </a>
            <a
              href="/documents"
              className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300"
            >
              Documents
            </a>
            <a
              href="/report"
              className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300"
            >
              Report
            </a>
            <a href="/about" className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300">
              About
            </a>
            <a href="#" className="text-[#006C70] hover:text-[#E6B325] font-medium transition-colors duration-300">
              Contact
            </a>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-[#006C70] p-2 hover:bg-[#006C70]/10 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="mt-4 py-4 border-t border-slate-200 animate-dropdown">
            <div className="flex flex-col gap-2">
              <a
                href="/"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Home
              </a>
              <a
                href="/services"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Services
              </a>
              <a
                href="/representatives"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Representatives
              </a>
              <a
                href="/documents"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Documents
              </a>
              <a
                href="/report"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Report
              </a>
              <a
                href="/about"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                About
              </a>
              <a
                href="#"
                className="px-4 py-2 text-[#006C70] hover:bg-[#006C70]/10 rounded-lg transition-colors font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar
