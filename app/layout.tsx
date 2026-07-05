import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'SNEH | Luxury Fashion',
  description: 'AI-powered premium fashion ecommerce platform for women.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans bg-stone-950 text-stone-100">
        {children}
      </body>
    </html>
  );
}
