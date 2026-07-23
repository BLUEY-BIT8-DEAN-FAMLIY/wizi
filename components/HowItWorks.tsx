'use client';

import { motion } from 'framer-motion';
import { Download, MapPin, Sparkles } from 'lucide-react';
import { GlassCard } from './GlassCard';

const STEPS = [
  {
    icon: Download,
    n: '01',
    title: 'Install in seconds',
    body: "One-tap install from the Play Store. Set your home, work, and preferred voice — and you're ready to drive.",
  },
  {
    icon: MapPin,
    n: '02',
    title: 'Drive anywhere',
    body: 'WIZI learns your routes, predicts traffic, and reroutes silently around problems before they slow you down.',
  },
  {
    icon: Sparkles,
    n: '03',
    title: 'Ask your co-pilot',
    body: '"Find a coffee on the way." "Cheapest gas under 4 km." Speak naturally — WIZI takes care of the rest.',
  },
];

export function HowItWorks() {
  return (
    <section id="how" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-neon">How it works</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Three steps to a <span className="text-gradient">better commute.</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6 relative">
          <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-px bg-gradient-to-r from-transparent via-neon/40 to-transparent" />
          {STEPS.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.n}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.12 }}
              >
                <GlassCard className="relative h-full p-7">
                  <div className="absolute top-7 right-7 font-display text-5xl font-bold text-white/[0.06]">{s.n}</div>
                  <div className="grid h-14 w-14 place-items-center rounded-2xl bg-neon/15 border border-neon/30 shadow-glowSoft">
                    <Icon className="text-neon" size={26} />
                  </div>
                  <h3 className="mt-5 text-2xl font-display font-bold">{s.title}</h3>
                  <p className="mt-2 text-white/65 leading-relaxed">{s.body}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
