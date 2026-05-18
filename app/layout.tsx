import type { Metadata } from 'next';
import { Inter, Cormorant_Garamond } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
});

export const metadata: Metadata = {
  title: 'NeoBond | Guia UCIN',
  description: 'Auxílio aos pais na fase de internamento dos seus filhos na UCIN.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased bg-[#fdfcf9] text-gray-900" suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
