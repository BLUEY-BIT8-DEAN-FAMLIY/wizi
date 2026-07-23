'use client';

import { Check } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { Button } from './Button';

const TIERS = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    highlight: false,
    body: 'Everything you need for daily driving.',
    features: [
      'Full turn-by-turn navigation',
      'Live community reports',
      '2D & 3D map modes',
      'Voice navigation',
      'Offline regions (1 country)',
    ],
    cta: 'Get the app',
    href: '#download',
  },
  {
    name: 'Pro',
    price: '$4.99',
    period: '/ month',
    highlight: true,
    body: 'Everything in Free, plus the AI co-pilot.',
    features: [
      'AI co-pilot (unlimited)',
      'Predictive traffic model',
      'Offline regions (worldwide)',
      'Live trip sharing',
      'EV smart routing',
      'Ad-free experience',
    ],
    cta: 'Subscribe with WIZI PAY',
    href: '/pay?plan=pro-monthly',
  },
  {
    name: 'Fleet',
    price: 'Custom',
    period: '',
    highlight: false,
    body: 'For ride-share, logistics, and delivery fleets.',
    features: [
      'Everything in Pro',
      'Fleet dashboard',
      'Group driving',
      'API access',
      'Priority support',
      'Custom branding',
    ],
    cta: 'Subscribe with WIZI PAY',
    href: '/pay?plan=fleet',
  },
];

export function PricingSection() {
  return (
    <section id="pricing" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl mx-auto text-center">
          <div className="text-xs uppercase tracking-[0.2em] text-neon">Pricing</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            <span className="text-gradient">Free forever.</span> Pro when you want it.
          </h2>
          <p className="mt-4 text-white/65 text-lg">
            No ads. No data selling. Cancel anytime. We make money when you choose to upgrade.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {TIERS.map((t) => (
            <GlassCard
              key={t.name}
              strong={t.highlight}
              glow={t.highlight}
              className={`p-7 relative ${t.highlight ? 'border-neon/40' : ''}`}
            >
              {t.highlight ? (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-gradient-to-r from-neon-soft to-neon text-bg-900 px-3 py-1 text-xs font-bold uppercase tracking-wider">
                  Most popular
                </div>
              ) : null}
              <h3 className="text-2xl font-display font-bold">{t.name}</h3>
              <div className="mt-1 text-sm text-white/60">{t.body}</div>
              <div className="mt-6 flex items-baseline gap-2">
                <span className="font-display text-5xl font-bold">{t.price}</span>
                <span className="text-white/55">{t.period}</span>
              </div>
              <ul className="mt-7 space-y-3">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-3">
                    <div className="mt-0.5 grid h-5 w-5 place-items-center rounded-full bg-neon/15 shrink-0">
                      <Check size={12} className="text-neon" />
                    </div>
                    <span className="text-sm text-white/80">{f}</span>
                  </li>
                ))}
              </ul>
              <Button href={t.href} variant={t.highlight ? 'primary' : 'outline'} size="lg" className="mt-8 w-full">
                {t.cta}
              </Button>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
