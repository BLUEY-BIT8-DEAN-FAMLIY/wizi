'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Github, Twitter, Instagram, Linkedin } from 'lucide-react';
import { Logo } from './Logo';

const LINKS: Record<string, Array<{ label: string; href: string }>> = {
  Product: [
    { label: 'Features', href: '/#features' },
    { label: 'AI Co-Pilot', href: '/ai' },
    { label: 'Live app', href: '/app' },
    { label: 'Pricing', href: '/#pricing' },
    { label: 'Roadmap', href: '#' },
  ],
  Company: [
    { label: 'About', href: '#' },
    { label: 'Blog', href: '#' },
    { label: 'Careers', href: '#' },
    { label: 'Press', href: '#' },
    { label: 'Contact', href: '#' },
  ],
  Resources: [
    { label: 'Help center', href: '#' },
    { label: 'API docs', href: '#' },
    { label: 'Status', href: '#' },
    { label: 'Community forum', href: '#' },
  ],
  Legal: [
    { label: 'Privacy', href: '#' },
    { label: 'Terms', href: '#' },
    { label: 'Cookies', href: '#' },
    { label: 'Security', href: '#' },
  ],
};

export function Footer() {
  const pathname = usePathname();
  if (pathname?.startsWith('/app') || pathname?.startsWith('/ai')) return null;

  return (
    <footer className="relative border-t border-white/5 mt-12">
      <div className="mx-auto max-w-7xl px-4 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2">
            <Logo size={40} />
            <p className="mt-4 text-sm text-white/55 max-w-xs">
              AI-powered navigation, reimagined. Built by drivers, for drivers.
            </p>
            <div className="mt-5 flex gap-2">
              {[Twitter, Github, Instagram, Linkedin].map((Icon, i) => (
                <Link
                  key={i}
                  href="#"
                  aria-label="social link"
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/10 text-white/70 hover:text-neon hover:border-neon/40 transition-colors"
                >
                  <Icon size={15} />
                </Link>
              ))}
            </div>
          </div>

          {Object.entries(LINKS).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-xs uppercase tracking-wider text-white/50 font-semibold">{title}</h4>
              <ul className="mt-4 space-y-2">
                {items.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-sm text-white/75 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs text-white/45">
            © {new Date().getFullYear()} WIZI Navigation, Inc. All rights reserved.
          </div>
          <div className="text-xs text-white/45 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-success animate-pulseGlow" />
            All systems operational
          </div>
        </div>
      </div>
    </footer>
  );
}
