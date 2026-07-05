import Link from 'next/link';
import { ArrowRight, CreditCard, ShieldCheck, Truck } from 'lucide-react';

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-stone-950">
      <header className="border-b border-white/10 bg-stone-950/90">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 lg:px-8">
          <Link href="/" className="font-[serif] text-2xl font-semibold tracking-[0.3em] text-white">SNEH</Link>
          <p className="text-sm text-stone-400">Secure checkout</p>
        </div>
      </header>

      <section className="mx-auto grid max-w-7xl gap-8 px-4 py-10 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
        <div className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-6">
          <h1 className="text-3xl font-semibold text-white">Checkout</h1>
          <p className="mt-3 text-stone-400">Guest checkout, digital invoicing, and flexible payment methods built for premium commerce.</p>

          <div className="mt-8 space-y-4">
            <div className="rounded-[1rem] border border-white/10 bg-stone-950/70 p-4">
              <div className="flex items-center justify-between">
                <p className="text-white">Delivery address</p>
                <span className="text-sm text-brand-200">Edit</span>
              </div>
              <p className="mt-2 text-sm text-stone-400">SNEH House, Kathmandu, Nepal</p>
            </div>
            <div className="rounded-[1rem] border border-white/10 bg-stone-950/70 p-4">
              <div className="flex items-center justify-between">
                <p className="text-white">Payment</p>
                <span className="text-sm text-brand-200">Multiple options</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-3">
                {['COD', 'eSewa', 'Khalti', 'Stripe'].map((method) => (
                  <span key={method} className="rounded-full border border-white/10 px-3 py-1 text-sm text-stone-300">{method}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-[1.5rem] border border-brand-500/20 bg-gradient-to-br from-brand-500/15 to-stone-900 p-6">
          <div className="flex items-center gap-2 text-brand-100"><ShieldCheck size={18} /> Secure payment</div>
          <h2 className="mt-4 text-2xl font-semibold text-white">Order summary</h2>
          <div className="mt-6 space-y-4 text-sm text-stone-300">
            <div className="flex items-center justify-between"><span>Silk Saree</span><span>₹14,999</span></div>
            <div className="flex items-center justify-between"><span>Express shipping</span><span>₹499</span></div>
            <div className="flex items-center justify-between"><span>Tax</span><span>₹1,200</span></div>
            <div className="mt-4 border-t border-white/10 pt-4 flex items-center justify-between text-base font-semibold text-white"><span>Total</span><span>₹16,698</span></div>
          </div>
          <button className="mt-8 flex w-full items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-medium text-stone-950">Place order <ArrowRight size={16} /></button>
          <div className="mt-6 flex items-center gap-3 text-sm text-stone-400"><Truck size={16} /> Estimated delivery in 2-4 business days</div>
          <div className="mt-2 flex items-center gap-3 text-sm text-stone-400"><CreditCard size={16} /> PCI-ready payment flows</div>
        </div>
      </section>
    </main>
  );
}
