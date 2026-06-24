import Link from 'next/link'
import { Share2, MessageSquare, Share, Globe, Mail, Phone, MapPin } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-8">
          {/* Brand */}
          <div className="col-span-1">
            <h3 className="font-bold text-xl mb-4">Merkato</h3>
            <p className="text-sm opacity-80 mb-4">Premium quality products delivered to your doorstep.</p>
            <div className="flex gap-3">
              <a href="#" className="hover:opacity-100 opacity-70 transition">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-100 opacity-70 transition">
                <MessageSquare className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-100 opacity-70 transition">
                <Share className="w-5 h-5" />
              </a>
              <a href="#" className="hover:opacity-100 opacity-70 transition">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">Support</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Contact Us</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Track Order</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Returns</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">FAQ</Link></li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">About Us</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Careers</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Blog</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Press</Link></li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Privacy Policy</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Terms & Conditions</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Cookie Policy</Link></li>
              <li><Link href="#" className="opacity-80 hover:opacity-100 transition">Sitemap</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex gap-2">
                <Mail className="w-5 h-5 flex-shrink-0" />
                <span>support@merkato.com</span>
              </li>
              <li className="flex gap-2">
                <Phone className="w-5 h-5 flex-shrink-0" />
                <span>+2513030303</span>
              </li>
              <li className="flex gap-2">
                <MapPin className="w-5 h-5 flex-shrink-0" />
                <span>Lemi Kura, Addis Ababa, Ethiopia</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Newsletter */}
        <div className="border-t border-white/20 py-8 -mx-4 px-4">
          <div className="max-w-md">
            <h4 className="font-semibold mb-3">Subscribe to our newsletter</h4>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button className="px-6 py-2 bg-primary text-white rounded-lg hover:bg-primary/90 transition font-semibold">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/20 py-4">
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center text-sm opacity-80">
          <p>&copy; 2024 Merkato Store. All rights reserved.</p>
          <p>Secure payments trusted by millions</p>
        </div>
      </div>
    </footer>
  )
}
