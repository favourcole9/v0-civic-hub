import Link from "next/link"
import { Phone, Mail, MapPin } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-[#006C70] text-white px-4 py-12 mt-auto relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-64 h-64 african-pattern text-[#E6B325] opacity-20 pointer-events-none" />
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
        <div>
          <h3 className="font-extrabold text-lg mb-4 text-[#E6B325]">About</h3>
          <p className="text-sm font-medium text-white/90 mb-4">
            CivicAccess helps Sierra Leoneans access verified government information quickly and transparently.
          </p>
          <Link href="/about" className="text-sm font-medium hover:text-[#E6B325] transition-colors">
            Learn More →
          </Link>
        </div>

        <div>
          <h3 className="font-extrabold text-lg mb-4 text-[#E6B325]">Contact</h3>
          <ul className="space-y-2 font-medium">
            <li className="flex items-center gap-2 text-sm">
              <Phone className="h-4 w-4 text-[#E6B325]" />
              <span>+232 XX XXX XXXX</span>
            </li>
            <li className="flex items-center gap-2 text-sm">
              <Mail className="h-4 w-4 text-[#E6B325]" />
              <span>info@civicaccess.sl</span>
            </li>
            <li className="flex items-center gap-2 text-sm">
              <MapPin className="h-4 w-4 text-[#E6B325]" />
              <span>Freetown, Sierra Leone</span>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-extrabold text-lg mb-4 text-[#E6B325]">Privacy</h3>
          <ul className="space-y-2 text-sm font-medium">
            <li>
              <Link href="#" className="hover:text-[#E6B325] transition-colors">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#E6B325] transition-colors">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-[#E6B325] transition-colors">
                Cookie Policy
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-8 pt-8 border-t border-white/20 text-center text-sm font-medium text-white/80">
        <p>© 2025 CivicAccess. Built with transparency for Sierra Leone.</p>
      </div>
    </footer>
  )
}

export default Footer
