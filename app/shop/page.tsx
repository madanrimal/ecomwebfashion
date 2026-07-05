import Link from 'next/link';
import { Filter, Search, SlidersHorizontal, Star } from 'lucide-react';

const products = [
  { name: 'Monarch Satin Dress', price: '₹9,999', tag: 'Best Seller', rating: 4.9 },
  { name: 'Pearl Lounge Set', price: '₹5,499', tag: 'New', rating: 4.7 },
  { name: 'Tailored Wool Blazer', price: '₹7,899', tag: 'Trending', rating: 4.8 },
  { name: 'Couture Street Jacket', price: '₹6,299', tag: 'Limited', rating: 4.6 },
];

export default function ShopPage() {
  return (
    <main className="min-h-screen bg-stone-950">
      <header className="border-b border-white/10 bg-stone-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link href="/" className="font-[serif] text-2xl font-semibold tracking-[0.3em] text-white">SNEH</Link>
          <div className="flex items-center gap-3 rounded-full border border-white/10 bg-stone-900 px-3 py-2 text-sm text-stone-400">
            <Search size={16} />
            <input className="w-40 bg-transparent outline-none" placeholder="Search products" />
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-8 lg:grid-cols-[280px_minmax(0,1fr)] lg:px-8">
        <aside className="rounded-[1.5rem] border border-white/10 bg-stone-900/70 p-6">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-white">Filters</h2>
            <Filter size={18} className="text-brand-300" />
          </div>
          <div className="space-y-6 text-sm text-stone-300">
            <div>
              <p className="mb-2 font-medium text-white">Category</p>
              <div className="space-y-2">
                {['Sarees', 'Kurtis', 'Dresses', 'Tops', 'Accessories'].map((item) => <div key={item}>{item}</div>)}
              </div>
            </div>
            <div>
              <p className="mb-2 font-medium text-white">Price</p>
              <div className="h-2 rounded-full bg-stone-800" />
            </div>
            <div>
              <p className="mb-2 font-medium text-white">Rating</p>
              <div className="flex gap-2 text-amber-400">{'★★★★★'.split('').map((star) => <span key={star}>{star}</span>)}</div>
            </div>
          </div>
        </aside>

        <div>
          <div className="mb-6 flex items-center justify-between rounded-[1.5rem] border border-white/10 bg-stone-900/70 px-4 py-4">
            <div>
              <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Shop</p>
              <h1 className="text-2xl font-semibold text-white">Luxury essentials</h1>
            </div>
            <button className="flex items-center gap-2 rounded-full border border-white/10 px-3 py-2 text-sm text-stone-300"><SlidersHorizontal size={16} /> Sort</button>
          </div>

          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {products.map((product) => (
              <div key={product.name} className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-4">
                <div className="mb-4 h-44 rounded-[1.2rem] bg-[linear-gradient(135deg,#44403c_0%,#1c1917_100%)]" />
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-brand-500/20 bg-brand-500/10 px-2.5 py-1 text-xs text-brand-100">{product.tag}</span>
                  <div className="flex items-center gap-1 text-amber-400"><Star size={14} fill="currentColor" /> {product.rating}</div>
                </div>
                <h3 className="mt-4 text-lg font-semibold text-white">{product.name}</h3>
                <p className="mt-2 text-sm text-stone-400">Premium finishing, elegant comfort, and impeccable fit.</p>
                <div className="mt-5 flex items-center justify-between">
                  <p className="text-lg font-semibold text-brand-100">{product.price}</p>
                  <button className="rounded-full bg-white px-4 py-2 text-sm text-stone-950">View</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
