'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { restaurant } from '@/lib/data'

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Reserve', href: '/reserve' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled || mobileOpen
          ? 'bg-elite-charcoal/95 backdrop-blur-md border-b border-elite-gold/10 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex items-center justify-between h-20">
        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none group">
          <span className="font-heading text-2xl font-bold tracking-widest text-elite-gold group-hover:text-elite-cream transition-colors duration-300">
            ELITE
          </span>
          <span className="text-[10px] tracking-[0.3em] uppercase text-elite-cream/70 -mt-0.5">
            Rooftop Restaurant
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-widest uppercase transition-colors duration-300 relative group ${
                pathname === link.href
                  ? 'text-elite-gold'
                  : 'text-elite-cream/80 hover:text-elite-gold'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px bg-elite-gold transition-all duration-300 ${
                  pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                }`}
              />
            </Link>
          ))}
          <Link
            href="/reserve"
            className="ml-2 px-5 py-2 border border-elite-gold/70 text-elite-gold text-sm tracking-widest uppercase hover:bg-elite-gold hover:text-elite-dark transition-all duration-300"
          >
            Book a Table
          </Link>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="md:hidden text-elite-cream hover:text-elite-gold transition-colors"
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden border-t border-elite-gold/10"
          >
            <nav className="flex flex-col px-6 py-4 gap-1 bg-elite-charcoal/98">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-3 text-sm tracking-widest uppercase border-b border-elite-gold/10 transition-colors duration-200 ${
                      pathname === link.href
                        ? 'text-elite-gold'
                        : 'text-elite-cream/80 hover:text-elite-gold'
                    }`}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navLinks.length * 0.06 }}
                className="pt-3"
              >
                <Link
                  href="/reserve"
                  className="block w-full text-center py-3 border border-elite-gold/70 text-elite-gold text-sm tracking-widest uppercase hover:bg-elite-gold hover:text-elite-dark transition-all duration-300"
                >
                  Book a Table
                </Link>
              </motion.div>
              <p className="text-elite-muted text-xs tracking-widest mt-4 pb-2">
                {restaurant.phone}
              </p>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
