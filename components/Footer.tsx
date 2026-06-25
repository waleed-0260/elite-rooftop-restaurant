import Link from 'next/link'
import { MapPin, Phone, Mail, Clock } from 'lucide-react'
import { restaurant } from '@/lib/data'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Reserve', href: '/reserve' },
]

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
    </svg>
  )
}

function TikTokIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.28 6.28 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9a8.18 8.18 0 004.79 1.52V7.07a4.85 4.85 0 01-1.02-.38z" />
    </svg>
  )
}

export default function Footer() {
  return (
    <footer className="bg-elite-charcoal border-t border-elite-gold/10">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 grid md:grid-cols-3 gap-12">
        {/* Brand */}
        <div className="flex flex-col gap-5">
          <div>
            <p className="font-heading text-3xl tracking-widest text-elite-gold font-bold">ELITE</p>
            <p className="text-[10px] tracking-[0.35em] uppercase text-elite-cream/50">
              Rooftop Restaurant
            </p>
          </div>
          <p className="text-elite-muted text-sm leading-relaxed max-w-xs">
            Multan's premium rooftop dining experience. Elevated cuisine, extraordinary views.
          </p>
          {/* Socials */}
          <div className="flex gap-3 pt-1">
            {[
              { href: restaurant.instagram, icon: InstagramIcon, label: 'Instagram' },
              { href: restaurant.facebook, icon: FacebookIcon, label: 'Facebook' },
              { href: restaurant.tiktok, icon: TikTokIcon, label: 'TikTok' },
            ].map(({ href, icon: Icon, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-9 h-9 border border-elite-gold/20 flex items-center justify-center text-elite-muted hover:border-elite-gold hover:text-elite-gold transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-elite-cream text-xs tracking-[0.3em] uppercase mb-6">Quick Links</h4>
          <ul className="space-y-3">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-elite-muted text-sm hover:text-elite-gold transition-colors duration-200"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-elite-cream text-xs tracking-[0.3em] uppercase mb-6">Contact Us</h4>
          <div className="space-y-4">
            {[
              { icon: MapPin, text: restaurant.address },
              { icon: Clock, text: restaurant.hours },
              { icon: Phone, text: restaurant.phone },
              { icon: Mail, text: restaurant.email },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-start gap-3">
                <Icon size={14} className="text-elite-gold mt-0.5 shrink-0" />
                <span className="text-elite-muted text-sm">{text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-elite-gold/8 px-6 lg:px-8 py-5">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-elite-muted text-xs tracking-wide">
            © {new Date().getFullYear()} Elite Rooftop Restaurant. All rights reserved.
          </p>
          <p className="text-elite-muted/50 text-xs">
            Mall of Cantt, SP Chowk, Cantt, Multan
          </p>
        </div>
      </div>
    </footer>
  )
}
