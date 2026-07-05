import Link from 'next/link';
import { ArrowRight, Sparkles, ShieldCheck, Truck, Star, Heart, ShoppingBag } from 'lucide-react';

const featuredCollections = [
  { title: 'Evening Glow', desc: 'Statement silhouettes for elevated nights', badge: 'New Drop' },
  { title: 'Workwear Edit', desc: 'Tailored polish for every meeting', badge: 'Editor’s Pick' },
  { title: 'Weekend Luxe', desc: 'Relaxed glamour with premium texture', badge: 'Trending' },
];

const products = [
  { name: 'Embroidered Silk Saree', price: '₹14,999', tag: 'Best Seller' },
  { name: 'Velvet Blazer Set', price: '₹8,999', tag: 'Trending' },
  { name: 'Modern Tailored Dress', price: '₹6,499', tag: 'New Arrival' },
];

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-stone-950/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <div>
            <p className="font-[family-name:var(--font-playfair)] text-2xl font-semibold tracking-[0.3em] text-white">SNEH</p>
            <p className="text-xs uppercase tracking-[0.4em] text-stone-400">Luxury Fashion</p>
          </div>
          <nav className="hidden gap-6 text-sm text-stone-300 md:flex">
            <Link href="#collections">Collections</Link>
            <Link href="#new-arrivals">New Arrivals</Link>
            <Link href="#journal">Journal</Link>
            <Link href="#faq">FAQ</Link>
          </nav>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/10 p-2 text-stone-300">♡</button>
            <button className="rounded-full bg-brand-500 px-4 py-2 text-sm font-medium text-white">Shop Now</button>
          </div>
        </div>
      </header>

      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_40%),linear-gradient(120deg,#111827_0%,#1c1917_100%)]" />
        <div className="relative mx-auto grid max-w-7xl gap-10 px-4 py-20 lg:grid-cols-[1.1fr_0.9fr] lg:px-8 lg:py-28">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-brand-500/30 bg-brand-500/10 px-3 py-1 text-sm text-brand-100">
              <Sparkles size={16} /> AI-curated premium fashion
            </div>
            <h1 className="font-[family-name:var(--font-playfair)] text-4xl leading-tight sm:text-6xl">
              World-class fashion for the modern woman.
            </h1>
            <p className="mt-6 text-lg leading-8 text-stone-300">
              Discover sculptural silhouettes, premium fabrics, and intelligent style guidance crafted for the bold, elegant, and expressive.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#new-arrivals" className="rounded-full bg-white px-5 py-3 font-medium text-stone-950">Explore Collection</Link>
              <Link href="#ai" className="rounded-full border border-white/15 px-5 py-3 font-medium text-white">Meet AI Stylist</Link>
            </div>
            <div className="mt-10 flex flex-wrap gap-6 text-sm text-stone-300">
              <div className="flex items-center gap-2"><Truck size={16} className="text-brand-300" /> Fast Express Delivery</div>
              <div className="flex items-center gap-2"><ShieldCheck size={16} className="text-brand-300" /> Secure Checkout</div>
            </div>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-white/10 p-4 shadow-luxe backdrop-blur-xl">
            <div className="h-[480px] rounded-[1.5rem] bg-[url('https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80')] bg-cover bg-center" />
          </div>
        </div>
      </section>

      <section id="collections" className="mx-auto max-w-7xl px-4 py-16 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Featured Collections</p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-white">Curated for the season</h2>
          </div>
          <Link href="#" className="text-sm text-brand-200">View All</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {featuredCollections.map((item) => (
            <div key={item.title} className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-6">
              <p className="text-sm text-brand-300">{item.badge}</p>
              <h3 className="mt-3 font-[family-name:var(--font-playfair)] text-2xl text-white">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-stone-400">{item.desc}</p>
              <button className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-brand-100">Shop now <ArrowRight size={16} /></button>
            </div>
          ))}
        </div>
      </section>

      <section id="new-arrivals" className="mx-auto max-w-7xl px-4 pb-16 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-brand-300">New Arrivals</p>
            <h2 className="mt-2 font-[family-name:var(--font-playfair)] text-3xl text-white">Fresh drops, refined taste</h2>
          </div>
          <Link href="#" className="text-sm text-brand-200">Browse more</Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {products.map((product) => (
            <div key={product.name} className="overflow-hidden rounded-[1.5rem] border border-white/10 bg-stone-900/80">
              <div className="h-56 bg-[linear-gradient(135deg,#292524_0%,#1c1917_100%)]" />
              <div className="p-6">
                <div className="mb-4 flex items-center justify-between">
                  <span className="rounded-full border border-brand-500/20 bg-brand-500/10 px-2.5 py-1 text-xs uppercase tracking-[0.3em] text-brand-100">{product.tag}</span>
                  <Heart size={18} className="text-stone-400" />
                </div>
                <h3 className="font-[family-name:var(--font-playfair)] text-xl text-white">{product.name}</h3>
                <div className="mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-amber-400"><Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /></div>
                  <p className="text-lg font-semibold text-brand-100">{product.price}</p>
                </div>
                <button className="mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-brand-500 px-4 py-3 text-sm font-medium text-white"><ShoppingBag size={16} /> Add to bag</button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="ai" className="mx-auto max-w-7xl px-4 pb-20 lg:px-8">
        <div className="rounded-[2rem] border border-brand-500/20 bg-gradient-to-br from-brand-500/20 to-stone-900 p-8 lg:p-12">
          <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-brand-200">AI Styling Suite</p>
              <h2 className="mt-3 font-[family-name:var(--font-playfair)] text-3xl text-white">Smart recommendations, elevated experiences</h2>
              <p className="mt-4 text-stone-300">From product discovery to delivery, every touchpoint is optimized for conversion, personalization, and trust.</p>
            </div>
            <div className="rounded-[1.5rem] border border-white/10 bg-stone-950/70 p-6">
              <ul className="space-y-4 text-sm text-stone-300">
                <li className="flex items-center gap-3"><Sparkles size={16} className="text-brand-300" /> AI fashion stylist recommendations</li>
                <li className="flex items-center gap-3"><Sparkles size={16} className="text-brand-300" /> Inventory-aware stock forecasting</li>
                <li className="flex items-center gap-3"><Sparkles size={16} className="text-brand-300" /> Personalized checkout and loyalty flows</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer id="faq" className="border-t border-white/10 bg-stone-900/70">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-stone-400 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <p>© 2026 SNEH. Premium fashion, responsibly crafted.</p>
          <div className="flex gap-4">
            <Link href="#">Privacy</Link>
            <Link href="#">Shipping</Link>
            <Link href="#">Support</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
