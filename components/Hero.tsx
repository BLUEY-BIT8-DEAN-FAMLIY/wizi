'use client';

import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Smartphone } from 'lucide-react';
import { Button } from './Button';
import { PhoneMockup } from './PhoneMockup';

const stats = [
  { label: 'Drivers', value: '1.2M+' },
  { label: 'Reports / day', value: '480K' },
  { label: 'Countries', value: '92' },
  { label: 'Avg. time saved', value: '11 min' },
];

export function Hero() {
  return (
    <section className="relative pt-28 md:pt-36 pb-24 md:pb-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 rounded-full glass px-3 py-1.5 text-xs text-white/80"
            >
              <Sparkles size={12} className="text-neon" />
              <span>New · AI co-pilot v2 is here</span>
              <span className="ml-1 rounded-full bg-neon/20 text-neon px-1.5 py-0.5 text-[10px] font-semibold">
                BETA
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05 }}
              className="mt-6 font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-tight leading-[1.02]"
            >
              Drive smarter
              <br />
              with an <span className="text-gradient">AI co-pilot</span>
              <br />
              riding shotgun.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="mt-6 max-w-xl text-lg text-white/70"
            >
              WIZI is the next-generation alternative to Waze and Google Maps. Live community
              reports, on-device traffic prediction, real maps, and an AI assistant that actually
              understands you.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.22 }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <Button href="/app" size="lg" icon={<Smartphone size={18} />} iconRight={<ArrowRight size={18} />}>
                Try the live app
              </Button>
              <Button href="/ai" size="lg" variant="outline" icon={<Sparkles size={18} />}>
                Talk to the AI
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.5 }}
              className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-4 max-w-lg"
            >
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="font-display text-2xl md:text-3xl font-bold">{s.value}</div>
                  <div className="text-xs text-white/60 mt-1">{s.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 32, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex justify-center"
          >
            <div
              className="pointer-events-none absolute inset-0 -m-12 rounded-[60px] opacity-50 blur-3xl"
              style={{
                background:
                  'conic-gradient(from 180deg at 50% 50%, #00E0FF 0deg, #7A5BFF 120deg, #FF3DD0 240deg, #00E0FF 360deg)',
              }}
            />
            <div className="animate-float">
              <PhoneMockup />
            </div>

            <FloatingCallout className="top-4 -left-4" icon="⚡" title="Re-routed" subtitle="Saving 4 min" />
            <FloatingCallout
              className="bottom-24 -right-8"
              icon="🛡️"
              title="Police ahead"
              subtitle="Confirmed by 12 drivers"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function FloatingCallout({
  className,
  icon,
  title,
  subtitle,
}: {
  className?: string;
  icon: string;
  title: string;
  subtitle: string;
}) {
  return (
    <div
      className={`absolute hidden md:flex items-center gap-3 rounded-2xl glass-strong px-4 py-3 shadow-card animate-float ${className ?? ''}`}
      style={{ animationDelay: '1s' }}
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-lg">{icon}</span>
      <div>
        <div className="text-sm font-semibold">{title}</div>
        <div className="text-xs text-white/60">{subtitle}</div>
      </div>
    </div>
  );
}
