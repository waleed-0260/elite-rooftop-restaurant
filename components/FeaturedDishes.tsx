'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { featured } from '@/lib/data'

const tagColors: Record<string, string> = {
  'Most Loved': 'bg-elite-gold text-elite-dark',
  "Chef's Pick": 'bg-elite-cream text-elite-dark',
  'Weekend Special': 'bg-elite-surface border border-elite-gold/40 text-elite-gold',
  'Crowd Favourite': 'bg-elite-charcoal border border-elite-cream/20 text-elite-cream',
}

export default function FeaturedDishes() {
  return (
    <section className="bg-elite-charcoal py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-10 bg-elite-gold" />
            <span className="text-elite-gold text-xs tracking-[0.4em] uppercase">Signature Dishes</span>
            <span className="h-px w-10 bg-elite-gold" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-elite-cream mb-4">
            Guest Favourites
          </h2>
          <p className="text-elite-muted text-base max-w-lg mx-auto">
            The dishes Multan keeps coming back for — bold, authentic, unforgettable.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {featured.map((dish, i) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className="group bg-elite-surface border border-elite-gold/10 hover:border-elite-gold/40 transition-all duration-400 flex flex-col overflow-hidden"
            >
              {/* Top accent bar */}
              <div className="h-1 w-full bg-gradient-to-r from-elite-gold/60 to-transparent group-hover:from-elite-gold transition-all duration-500" />

              <div className="p-7 flex flex-col gap-4 flex-1">
                {/* Tag */}
                <span
                  className={`self-start text-[10px] px-2.5 py-1 tracking-widest uppercase font-medium ${
                    tagColors[dish.tag ?? ''] ?? 'bg-elite-charcoal text-elite-muted'
                  }`}
                >
                  {dish.tag}
                </span>

                {/* Name */}
                <h3 className="font-heading text-2xl text-elite-cream group-hover:text-elite-gold transition-colors duration-300 leading-tight">
                  {dish.name}
                </h3>

                {/* Description */}
                <p className="text-elite-muted text-sm leading-relaxed flex-1">
                  {dish.description}
                </p>

                {/* Price */}
                <div className="flex items-center justify-between pt-4 border-t border-elite-gold/10">
                  <span className="font-heading text-xl text-elite-gold">{dish.price}</span>
                  <Link
                    href="/menu"
                    className="text-xs tracking-widest uppercase text-elite-muted hover:text-elite-gold transition-colors duration-200"
                  >
                    View Menu →
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-14"
        >
          <Link
            href="/menu"
            className="inline-block px-8 py-4 border border-elite-gold/50 text-elite-gold text-sm tracking-widest uppercase hover:bg-elite-gold hover:text-elite-dark transition-all duration-300"
          >
            Full Menu →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
