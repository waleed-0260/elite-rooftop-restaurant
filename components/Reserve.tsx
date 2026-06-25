'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { MapPin, Clock, Phone, Mail, CheckCircle2 } from 'lucide-react'
import { restaurant } from '@/lib/data'

const timeSlots = [
  '12:00 PM', '12:30 PM', '1:00 PM', '1:30 PM', '2:00 PM', '2:30 PM',
  '3:00 PM', '3:30 PM', '4:00 PM', '5:00 PM', '6:00 PM', '6:30 PM',
  '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM',
  '10:00 PM', '10:30 PM', '11:00 PM', '11:30 PM', '12:00 AM',
]

const guestOptions = ['1', '2', '3', '4', '5', '6', '7', '8', '10', '12', '15+']

interface FormState {
  name: string
  phone: string
  email: string
  date: string
  time: string
  guests: string
  notes: string
}

const emptyForm: FormState = {
  name: '', phone: '', email: '', date: '', time: '', guests: '2', notes: '',
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.55, delay: i * 0.1 } }),
}

const inputClass =
  'w-full bg-elite-dark border border-elite-gold/20 text-elite-cream placeholder-elite-muted/50 px-4 py-3 text-sm focus:outline-none focus:border-elite-gold/60 transition-colors duration-200'

export default function Reserve() {
  const [form, setForm] = useState<FormState>(emptyForm)
  const [submitted, setSubmitted] = useState(false)

  const today = new Date().toISOString().split('T')[0]

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="reserve" className="bg-elite-dark py-28 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          custom={0}
          variants={fadeUp}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-6">
            <span className="h-px w-10 bg-elite-gold" />
            <span className="text-elite-gold text-xs tracking-[0.4em] uppercase">Reservations</span>
            <span className="h-px w-10 bg-elite-gold" />
          </div>
          <h2 className="font-heading text-5xl md:text-6xl text-elite-cream mb-4">
            Secure Your Table
          </h2>
          <p className="text-elite-muted text-base max-w-xl mx-auto">
            Book in advance and we'll have your table ready with the view you deserve.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-12">
          {/* Form */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={1}
            variants={fadeUp}
          >
            {submitted ? (
              <div className="flex flex-col items-center justify-center text-center py-20 gap-6 bg-elite-surface border border-elite-gold/20 px-8">
                <CheckCircle2 size={56} className="text-elite-gold" />
                <h3 className="font-heading text-3xl text-elite-cream">Reservation Received!</h3>
                <p className="text-elite-muted text-sm max-w-sm leading-relaxed">
                  Thank you, <span className="text-elite-cream">{form.name}</span>. We'll confirm
                  your table for {form.guests} guests on {form.date} at {form.time} shortly via{' '}
                  <span className="text-elite-gold">{restaurant.phone}</span>.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm(emptyForm) }}
                  className="px-6 py-2.5 border border-elite-gold/50 text-elite-gold text-sm tracking-widest uppercase hover:bg-elite-gold hover:text-elite-dark transition-all duration-300"
                >
                  Make Another
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="grid sm:grid-cols-2 gap-4">
                <div className="flex flex-col gap-1.5">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Full Name *</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Phone *</label>
                  <input
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    required
                    type="tel"
                    placeholder="03XX XXXXXXX"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Email</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="your@email.com"
                    className={inputClass}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Date *</label>
                  <input
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    required
                    type="date"
                    min={today}
                    className={`${inputClass} [color-scheme:dark]`}
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Time *</label>
                  <select
                    name="time"
                    value={form.time}
                    onChange={handleChange}
                    required
                    className={`${inputClass} cursor-pointer`}
                  >
                    <option value="" disabled>Select a time</option>
                    {timeSlots.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Guests *</label>
                  <select
                    name="guests"
                    value={form.guests}
                    onChange={handleChange}
                    required
                    className={`${inputClass} cursor-pointer`}
                  >
                    {guestOptions.map((g) => (
                      <option key={g} value={g}>{g} {g === '1' ? 'Guest' : 'Guests'}</option>
                    ))}
                  </select>
                </div>

                <div className="flex flex-col gap-1.5 sm:col-span-2">
                  <label className="text-elite-cream/60 text-xs tracking-widest uppercase">Special Requests</label>
                  <textarea
                    name="notes"
                    value={form.notes}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Allergies, occasion, seating preference..."
                    className={`${inputClass} resize-none`}
                  />
                </div>

                <div className="sm:col-span-2 pt-2">
                  <button
                    type="submit"
                    className="w-full py-4 bg-elite-gold text-elite-dark font-sans font-medium text-sm tracking-widest uppercase hover:bg-elite-cream transition-all duration-300"
                  >
                    Confirm Reservation
                  </button>
                </div>
              </form>
            )}
          </motion.div>

          {/* Info panel */}
          <motion.aside
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={2}
            variants={fadeUp}
            className="flex flex-col gap-6"
          >
            <div className="bg-elite-surface border border-elite-gold/10 p-8">
              <h3 className="font-heading text-2xl text-elite-cream mb-6">Get in Touch</h3>
              <div className="space-y-5">
                {[
                  { icon: MapPin, label: 'Location', value: restaurant.address },
                  { icon: Clock, label: 'Hours', value: restaurant.hours },
                  { icon: Phone, label: 'Phone', value: restaurant.phone },
                  { icon: Mail, label: 'Email', value: restaurant.email },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-9 h-9 border border-elite-gold/30 flex items-center justify-center shrink-0">
                      <Icon size={15} className="text-elite-gold" />
                    </div>
                    <div>
                      <p className="text-elite-muted text-xs tracking-widest uppercase mb-0.5">{label}</p>
                      <p className="text-elite-cream/80 text-sm">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-elite-charcoal border border-elite-gold/10 p-8">
              <h4 className="font-heading text-xl text-elite-gold mb-3">Reservation Policy</h4>
              <ul className="space-y-2 text-elite-muted text-sm leading-relaxed">
                <li>· Tables held for 15 minutes past booking time</li>
                <li>· For groups of 10+, call us directly</li>
                <li>· Mutton buffet available Friday – Sunday evenings</li>
                <li>· Dress code: Smart casual</li>
              </ul>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  )
}
