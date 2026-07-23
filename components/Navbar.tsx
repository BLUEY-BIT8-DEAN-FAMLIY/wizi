'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { Menu, Navigation2, X } from 'lucide-react';
import { Logo } from './Logo';
import { Button } from './Button';
import { AuthButton } from './AuthButton';
import { cn } from '@/lib/cn';

const NAV_LINKS = [
  { href: '/#features', label: 'Features' },
  { href: '/#how', label: 'How it works' },
  { href: '/app', label: 'Live app' },
  { href: '/ai', label: 'AI Co-Pilot' },
  { href: '/#pricing', label: 'Pricing' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // The /app and /ai routes are full-screen experiences with their own chrome.
  if (pathname?.startsWith('/app') || pathname?.startsWith('/ai')) return null;

  return (
    <header className={cn('fixed top-0 inset-x-0 z-50 transition-all duration-300', scrolled ? 'py-2' : 'py-4')}>
      <div className="mx-auto max-w-7xl px-4">
        <nav
          className={cn(
            'flex items-center justify-between rounded-full px-4 md:px-6 h-14 md:h-16 transition-all',
            scrolled ? 'glass-strong' : 'glass'
          )}
        >
          <Link href="/" className="flex items-center">
            <Logo size={32} />
          </Link>

          <ul className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-white/70 hover:text-white transition-colors">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:flex items-center gap-2">
            <AuthButton />
            <Button variant="primary" size="md" href="/app" icon={<Navigation2 size={16} />}>
              Launch app
            </Button>
          </div>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </nav>

        {open ? (
          <div className="md:hidden mt-2 rounded-2xl glass-strong p-4">
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} onClick={() => setOpen(false)} className="block py-2 text-white/80 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex gap-2">
              <Button variant="ghost" size="md" href="/login" className="flex-1">
                Sign in
              </Button>
              <Button variant="primary" size="md" href="/app" className="flex-1">
                Launch app
              </Button>
            </div>
          </div>
        ) : null}
      </div>
    </header>
  );
}
