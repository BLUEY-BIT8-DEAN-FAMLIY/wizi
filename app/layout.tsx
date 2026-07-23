import type { Metadata } from 'next';
import { Inter, Space_Grotesk } from 'next/font/google';
import './globals.css';
import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { BackgroundFX } from '@/components/BackgroundFX';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const grotesk = Space_Grotesk({ subsets: ['latin'], variable: '--font-grotesk', display: 'swap' });

export const metadata: Metadata = {
  title: 'WIZI — AI-powered navigation, reimagined',
  description:
    'A next-generation alternative to Waze and Google Maps. Live AI routing, community reports, real maps, and an in-car co-pilot that actually understands you.',
  metadataBase: new URL('https://wizi.app'),
  themeColor: '#05070C',
  openGraph: {
    title: 'WIZI — AI-powered navigation',
    description:
      'Smarter routes. Live community reports. An AI co-pilot in your car. Built for the next generation of driving.',
    url: 'https://wizi.app',
    siteName: 'WIZI',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WIZI — AI-powered navigation',
    description: 'AI co-pilot, live community reports, real maps. Drive smarter.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${grotesk.variable}`}>
      <body className="font-sans bg-bg-900 text-white antialiased">
        <BackgroundFX />
        <Navbar />
        <main className="relative">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
