'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronDown } from 'lucide-react'
import { restaurant } from '@/lib/data'

const HERO_IMAGE =
  'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80'

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden text-white"
      style={{
        backgroundImage: `url(${HERO_IMAGE})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Layered overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-elite-dark/80 via-elite-dark/60 to-elite-dark/90" />
      <div className="absolute inset-0 bg-gradient-to-t from-elite-dark via-transparent to-transparent" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex items-center gap-4 mb-8"
        >
          <span className="h-px w-12 bg-elite-gold" />
          <span className="text-elite-gold text-xs tracking-[0.4em] uppercase font-sans font-light">
            Multan · Mall of Cantt
          </span>
          <span className="h-px w-12 bg-elite-gold" />
        </motion.div>

        {/* Main heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="font-heading text-6xl md:text-8xl lg:text-9xl font-bold text-elite-cream leading-none tracking-tight mb-6"
        >
          {restaurant.name.split(' ').slice(0, 1).join(' ')}
          <br />
          <span className="text-elite-gold italic font-normal">
            {restaurant.name.split(' ').slice(1, 2).join(' ')}
          </span>
          <br />
          {restaurant.name.split(' ').slice(2).join(' ')}
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="text-elite-cream/70 text-lg md:text-xl font-light tracking-[0.15em] uppercase mb-3"
        >
          {restaurant.tagline}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.85 }}
          className="text-elite-muted text-sm md:text-base font-light tracking-wide max-w-lg mb-12"
        >
          Multan's most elevated dining experience — where every meal is framed by the city skyline.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link
            href="/reserve"
            className="px-8 py-4 bg-elite-gold text-elite-dark font-sans font-medium text-sm tracking-widest uppercase hover:bg-elite-cream transition-all duration-300 hover:scale-105"
          >
            Reserve a Table
          </Link>
          <Link
            href="/menu"
            className="px-8 py-4 border border-elite-cream/40 text-elite-cream font-sans text-sm tracking-widest uppercase hover:border-elite-gold hover:text-elite-gold transition-all duration-300"
          >
            Explore Menu
          </Link>
        </motion.div>

        {/* Hours badge */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="mt-14 flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-elite-gold animate-pulse" />
          <span className="text-elite-muted text-xs tracking-[0.25em] uppercase">
            Open Daily · {restaurant.hours}
          </span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-elite-muted"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.div>
    </section>
  )
}
