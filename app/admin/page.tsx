import Link from 'next/link';
import { BarChart3, Box, ShoppingCart, Users, Zap } from 'lucide-react';

const cards = [
  { title: 'Revenue', value: '₹84.2M', icon: BarChart3 },
  { title: 'Orders', value: '12,485', icon: ShoppingCart },
  { title: 'Customers', value: '84,920', icon: Users },
  { title: 'Inventory', value: '98.2%', icon: Box },
];

export default function AdminPage() {
  return (
    <main className="min-h-screen bg-stone-950 p-6 text-stone-100">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.4em] text-brand-300">Admin Console</p>
            <h1 className="mt-2 text-3xl font-semibold text-white">AI-powered operating center</h1>
          </div>
          <Link href="/" className="rounded-full border border-white/10 px-4 py-2 text-sm text-stone-300">Back to storefront</Link>
        </div>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-[1.25rem] border border-white/10 bg-stone-900/80 p-6">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-stone-400">{card.title}</p>
                  <Icon size={18} className="text-brand-300" />
                </div>
                <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-6">
            <div className="flex items-center gap-2 text-brand-200"><Zap size={18} /> AI operations</div>
            <h2 className="mt-3 text-xl font-semibold text-white">Demand forecasting and growth signals</h2>
            <p className="mt-3 text-sm text-stone-400">Inventory, customer insights, and merchandising decisions are surfaced in a single intelligent dashboard.</p>
          </div>
          <div className="rounded-[1.5rem] border border-white/10 bg-stone-900/80 p-6">
            <h2 className="text-xl font-semibold text-white">Operational modules</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-300">
              <li>Orders and fulfillment</li>
              <li>CRM and loyalty</li>
              <li>Inventory and supplier management</li>
              <li>Payments and reports</li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
