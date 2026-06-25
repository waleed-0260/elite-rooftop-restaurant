'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, ShoppingBag, X, Trash2 } from 'lucide-react'
import Link from 'next/link'
import { menu, type MenuCategory } from '@/lib/data'

/* ─── Cart types ─────────────────────────────────────────────── */
interface CartItem {
  id: number
  name: string
  price: string
  priceNum: number
  qty: number
}

/* ─── Image placeholder per category ─────────────────────────── */
const categoryGradients: Record<string, string> = {
  Appetizers:    'from-amber-900/80 via-yellow-950/70 to-elite-surface',
  'BBQ & Grill': 'from-red-900/80 via-orange-950/70 to-elite-surface',
  'Main Course': 'from-yellow-900/80 via-amber-950/70 to-elite-surface',
  Desserts:      'from-pink-900/80 via-rose-950/70 to-elite-surface',
  Beverages:     'from-teal-900/80 via-cyan-950/70 to-elite-surface',
}

function FoodImagePlaceholder({
  emoji,
  category,
  name,
}: {
  emoji: string
  category: string
  name: string
}) {
  return (
    <div
      className={`relative w-full h-44 bg-gradient-to-br ${
        categoryGradients[category] ?? 'from-elite-charcoal to-elite-surface'
      } flex flex-col items-center justify-center overflow-hidden`}
    >
      {/* decorative ring */}
      <div className="absolute w-28 h-28 rounded-full border border-elite-gold/10" />
      <div className="absolute w-20 h-20 rounded-full border border-elite-gold/5" />
      <span className="text-5xl drop-shadow-lg z-10">{emoji}</span>
      <span className="mt-2 text-elite-gold/30 text-[10px] tracking-[0.25em] uppercase z-10 px-4 text-center line-clamp-1">
        {name}
      </span>
    </div>
  )
}

/* ─── Single menu card ────────────────────────────────────────── */
function MenuCard({
  item,
  emoji,
  category,
  index,
  cartQty,
  onAdd,
  onRemove,
}: {
  item: MenuCategory['items'][0]
  emoji: string
  category: string
  index: number
  cartQty: number
  onAdd: () => void
  onRemove: () => void
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="group bg-elite-surface border border-elite-gold/10 hover:border-elite-gold/30 transition-all duration-300 flex flex-col overflow-hidden"
    >
      {/* Image placeholder */}
      <FoodImagePlaceholder emoji={emoji} category={category} name={item.name} />

      {/* Content */}
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-heading text-xl text-elite-cream group-hover:text-elite-gold transition-colors duration-300 leading-snug">
            {item.name}
          </h3>
          <span className="font-heading text-lg text-elite-gold whitespace-nowrap shrink-0">
            {item.price}
          </span>
        </div>

        <p className="text-elite-muted text-sm leading-relaxed flex-1">{item.description}</p>

        {/* Add to order controls */}
        <div className="mt-auto pt-4 border-t border-elite-gold/10">
          {cartQty === 0 ? (
            <button
              onClick={onAdd}
              className="w-full flex items-center justify-center gap-2 py-2.5 border border-elite-gold/40 text-elite-gold text-xs tracking-widest uppercase hover:bg-elite-gold hover:text-elite-dark transition-all duration-300"
            >
              <Plus size={13} />
              Add to Order
            </button>
          ) : (
            <div className="flex items-center justify-between gap-2">
              <button
                onClick={onRemove}
                className="w-9 h-9 flex items-center justify-center border border-elite-gold/40 text-elite-gold hover:bg-elite-gold/10 transition-colors"
              >
                <Minus size={14} />
              </button>
              <span className="font-heading text-elite-gold text-lg w-6 text-center">
                {cartQty}
              </span>
              <button
                onClick={onAdd}
                className="w-9 h-9 flex items-center justify-center border border-elite-gold/40 text-elite-gold hover:bg-elite-gold/10 transition-colors"
              >
                <Plus size={14} />
              </button>
              <span className="ml-auto text-elite-muted text-xs">
                Rs {(item.priceNum * cartQty).toLocaleString()}
              </span>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  )
}

/* ─── Order summary drawer ───────────────────────────────────── */
function OrderDrawer({
  cart,
  onAdd,
  onRemove,
  onClear,
  onClose,
}: {
  cart: CartItem[]
  onAdd: (id: number) => void
  onRemove: (id: number) => void
  onClear: () => void
  onClose: () => void
}) {
  const total = cart.reduce((s, i) => s + i.priceNum * i.qty, 0)

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', stiffness: 300, damping: 32 }}
      className="fixed top-0 right-0 h-full w-full max-w-sm bg-elite-charcoal border-l border-elite-gold/15 z-50 flex flex-col shadow-2xl"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-elite-gold/10">
        <div className="flex items-center gap-2">
          <ShoppingBag size={18} className="text-elite-gold" />
          <h3 className="font-heading text-xl text-elite-cream">Your Order</h3>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onClear}
            className="text-elite-muted hover:text-red-400 transition-colors text-xs tracking-widest uppercase flex items-center gap-1"
          >
            <Trash2 size={13} /> Clear
          </button>
          <button
            onClick={onClose}
            className="text-elite-muted hover:text-elite-cream transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      </div>

      {/* Items */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-4 py-3 border-b border-elite-gold/8"
          >
            <div className="flex-1 min-w-0">
              <p className="text-elite-cream text-sm font-medium truncate">{item.name}</p>
              <p className="text-elite-muted text-xs mt-0.5">{item.price}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => onRemove(item.id)}
                className="w-7 h-7 flex items-center justify-center border border-elite-gold/30 text-elite-gold hover:bg-elite-gold/10 transition-colors"
              >
                <Minus size={12} />
              </button>
              <span className="font-heading text-elite-gold w-5 text-center">{item.qty}</span>
              <button
                onClick={() => onAdd(item.id)}
                className="w-7 h-7 flex items-center justify-center border border-elite-gold/30 text-elite-gold hover:bg-elite-gold/10 transition-colors"
              >
                <Plus size={12} />
              </button>
            </div>
            <span className="text-elite-cream/70 text-sm w-20 text-right shrink-0">
              Rs {(item.priceNum * item.qty).toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="px-6 py-5 border-t border-elite-gold/10 space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-elite-muted text-sm tracking-wide uppercase">Total</span>
          <span className="font-heading text-2xl text-elite-gold">
            Rs {total.toLocaleString()}
          </span>
        </div>
        <p className="text-elite-muted/60 text-xs">
          Taxes &amp; service charges may apply.
        </p>
        <Link
          href="/reserve"
          onClick={onClose}
          className="block w-full text-center py-3.5 bg-elite-gold text-elite-dark font-sans font-medium text-sm tracking-widest uppercase hover:bg-elite-cream transition-all duration-300"
        >
          Reserve &amp; Confirm Order
        </Link>
      </div>
    </motion.div>
  )
}

/* ─── Main Menu component ────────────────────────────────────── */
export default function Menu() {
  const [active, setActive] = useState(menu[0].category)
  const [cart, setCart] = useState<CartItem[]>([])
  const [drawerOpen, setDrawerOpen] = useState(false)

  const activeCategory = menu.find((c) => c.category === active)!
  const totalItems = cart.reduce((s, i) => s + i.qty, 0)
  const totalPrice = cart.reduce((s, i) => s + i.priceNum * i.qty, 0)

  function addToCart(item: MenuCategory['items'][0]) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === item.id)
      if (existing) return prev.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
      return [...prev, { id: item.id, name: item.name, price: item.price, priceNum: item.priceNum, qty: 1 }]
    })
  }

  function removeFromCart(id: number) {
    setCart((prev) => {
      const existing = prev.find((c) => c.id === id)
      if (!existing) return prev
      if (existing.qty === 1) return prev.filter((c) => c.id !== id)
      return prev.map((c) => c.id === id ? { ...c, qty: c.qty - 1 } : c)
    })
  }

  function clearCart() {
    setCart([])
  }

  return (
    <>
      <section id="menu" className="bg-elite-charcoal py-28 px-6">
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
              <span className="text-elite-gold text-xs tracking-[0.4em] uppercase">Our Menu</span>
              <span className="h-px w-10 bg-elite-gold" />
            </div>
            <h2 className="font-heading text-5xl md:text-6xl text-elite-cream mb-4">
              Crafted with Passion
            </h2>
            <p className="text-elite-muted text-base max-w-xl mx-auto">
              From traditional Pakistani flavors to international specialties — every dish tells a story.
            </p>
          </motion.div>

          {/* Category Tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 mb-12 scrollbar-none">
            {menu.map((cat) => (
              <button
                key={cat.category}
                onClick={() => setActive(cat.category)}
                className={`flex items-center gap-2 px-5 py-2.5 text-sm tracking-wider whitespace-nowrap border transition-all duration-300 shrink-0 ${
                  active === cat.category
                    ? 'bg-elite-gold text-elite-dark border-elite-gold font-medium'
                    : 'bg-transparent text-elite-muted border-elite-gold/20 hover:border-elite-gold/50 hover:text-elite-cream'
                }`}
              >
                <span className="text-base">{cat.emoji}</span>
                {cat.category}
              </button>
            ))}
          </div>

          {/* Items Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="text-3xl">{activeCategory.emoji}</span>
                <h3 className="font-heading text-3xl text-elite-cream">{activeCategory.category}</h3>
                <span className="text-elite-muted text-sm">({activeCategory.items.length} items)</span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeCategory.items.map((item, i) => (
                  <MenuCard
                    key={item.id}
                    item={item}
                    emoji={activeCategory.emoji}
                    category={activeCategory.category}
                    index={i}
                    cartQty={cart.find((c) => c.id === item.id)?.qty ?? 0}
                    onAdd={() => addToCart(item)}
                    onRemove={() => removeFromCart(item.id)}
                  />
                ))}
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Footer CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mt-16 pt-16 border-t border-elite-gold/10"
          >
            <p className="text-elite-muted mb-6 text-sm tracking-wide">
              Prices are subject to change. Some items available on selected days.
            </p>
            <Link
              href="/reserve"
              className="inline-block px-8 py-4 bg-elite-gold text-elite-dark font-sans font-medium text-sm tracking-widest uppercase hover:bg-elite-cream transition-all duration-300"
            >
              Reserve Your Table
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Floating order bar */}
      <AnimatePresence>
        {totalItems > 0 && !drawerOpen && (
          <motion.div
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 30 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-3rem)] max-w-lg"
          >
            <button
              onClick={() => setDrawerOpen(true)}
              className="w-full flex items-center justify-between px-6 py-4 bg-elite-gold text-elite-dark shadow-2xl hover:bg-elite-cream transition-colors duration-300"
            >
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} />
                <span className="font-sans font-medium text-sm tracking-wide">
                  {totalItems} {totalItems === 1 ? 'item' : 'items'} in order
                </span>
              </div>
              <span className="font-heading text-lg">
                Rs {totalPrice.toLocaleString()} →
              </span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Backdrop */}
      <AnimatePresence>
        {drawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-elite-dark/70 backdrop-blur-sm z-40"
            onClick={() => setDrawerOpen(false)}
          />
        )}
      </AnimatePresence>

      {/* Order drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <OrderDrawer
            cart={cart}
            onAdd={(id) => {
              const item = menu.flatMap((c) => c.items).find((i) => i.id === id)
              if (item) addToCart(item)
            }}
            onRemove={removeFromCart}
            onClear={clearCart}
            onClose={() => setDrawerOpen(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
