import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import FeaturedDishes from '@/components/FeaturedDishes'
import About from '@/components/About'
import Footer from '@/components/Footer'
import Link from 'next/link'

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedDishes />
        <About />

        {/* CTA banner */}
        <section className="bg-elite-surface border-t border-b border-elite-gold/15 py-20 px-6 text-center">
          <div className="max-w-2xl mx-auto flex flex-col items-center gap-6">
            <span className="text-elite-gold text-xs tracking-[0.4em] uppercase">
              Experience It Tonight
            </span>
            <h2 className="font-heading text-4xl md:text-5xl text-elite-cream">
              Reserve Your Table Above the City
            </h2>
            <p className="text-elite-muted text-base">
              Open daily · {`12:00 PM – 1:00 AM`} · Mall of Cantt, Multan
            </p>
            <Link
              href="/reserve"
              className="mt-2 px-10 py-4 bg-elite-gold text-elite-dark font-sans font-medium text-sm tracking-widest uppercase hover:bg-elite-cream transition-all duration-300"
            >
              Book a Table
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
