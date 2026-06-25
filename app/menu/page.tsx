import Navbar from '@/components/Navbar'
import Menu from '@/components/Menu'
import Footer from '@/components/Footer'

export const metadata = {
  title: 'Menu — Elite Rooftop Restaurant | Multan',
  description:
    'Explore our full menu — authentic Pakistani cuisine, BBQ & Grill, desserts, and beverages at Elite Rooftop Restaurant, Multan.',
}

export default function MenuPage() {
  return (
    <>
      <Navbar />
      <main className="flex-1 pt-20">
        {/* Page hero strip */}
        <div
          className="h-60 flex items-end pb-12 px-6 relative"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80)',
            backgroundSize: 'cover',
            backgroundPosition: 'center 60%',
          }}
        >
          <div className="absolute inset-0 bg-elite-dark/75" />
          <div className="relative max-w-7xl mx-auto w-full">
            <p className="text-elite-gold text-xs tracking-[0.4em] uppercase mb-2">Crafted with Passion</p>
            <h1 className="font-heading text-5xl text-elite-cream">Our Menu</h1>
          </div>
        </div>

        <Menu />
      </main>
      <Footer />
    </>
  )
}
