'use client'

import { motion } from 'framer-motion'
import { MapPin, Clock, Phone } from 'lucide-react'
import { restaurant } from '@/lib/data'

const stats = [
  { value: '2021', label: 'Est.' },
  { value: '180°', label: 'City Views' },
  { value: '200+', label: 'Seats' },
  { value: '50+', label: 'Menu Items' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.12 },
  }),
}

export default function About() {
  return (
    <section id="about" className="bg-elite-dark py-28 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        {/* Section label */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="flex items-center gap-4 mb-6"
        >
          <span className="h-px w-10 bg-elite-gold" />
          <span className="text-elite-gold text-xs tracking-[0.4em] uppercase">Our Story</span>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — text */}
          <div>
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={1}
              variants={fadeUp}
              className="font-heading text-5xl md:text-6xl text-elite-cream leading-tight mb-8"
            >
              Multan's Highest
              <br />
              <span className="text-elite-gold italic">Dining Destination</span>
            </motion.h2>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={2}
              variants={fadeUp}
              className="text-elite-cream/70 text-base leading-relaxed mb-6"
            >
              Perched atop the Mall of Cantt at SP Chowk, Elite Rooftop Restaurant was born from a
              vision to give Multan a dining experience worthy of its heritage. We blend the
              soulful flavors of authentic Pakistani cuisine with an ambiance that transforms every
              meal into a memory.
            </motion.p>

            <motion.p
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={3}
              variants={fadeUp}
              className="text-elite-cream/70 text-base leading-relaxed mb-10"
            >
              From our slow-cooked Desi Karahi to our charcoal-grilled BBQ platters and
              internationally inspired desserts, every dish is crafted with care, quality
              ingredients, and a deep respect for the art of hospitality.
            </motion.p>

            {/* Contact details */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={4}
              variants={fadeUp}
              className="space-y-4"
            >
              {[
                { icon: MapPin, text: restaurant.address },
                { icon: Clock, text: `Open Daily · ${restaurant.hours}` },
                { icon: Phone, text: restaurant.phone },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex items-start gap-3 text-sm text-elite-cream/60">
                  <Icon size={16} className="text-elite-gold mt-0.5 shrink-0" />
                  <span>{text}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — stats + image-style block */}
          <div className="flex flex-col gap-8">
            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  custom={i + 2}
                  variants={fadeUp}
                  className="bg-elite-surface border border-elite-gold/10 p-8 flex flex-col items-center text-center hover:border-elite-gold/30 transition-colors duration-300"
                >
                  <span className="font-heading text-4xl text-elite-gold mb-2">{stat.value}</span>
                  <span className="text-elite-muted text-xs tracking-[0.3em] uppercase">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>

            {/* Decorative quote block */}
            <motion.blockquote
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={6}
              variants={fadeUp}
              className="relative bg-elite-charcoal border-l-2 border-elite-gold px-8 py-7"
            >
              <p className="font-heading text-2xl text-elite-cream/90 italic leading-relaxed">
                "Not just a meal — an experience above the ordinary."
              </p>
              <footer className="mt-4 text-elite-muted text-xs tracking-widest uppercase">
                — Elite Rooftop, Multan
              </footer>
            </motion.blockquote>
          </div>
        </div>
      </div>
    </section>
  )
}
