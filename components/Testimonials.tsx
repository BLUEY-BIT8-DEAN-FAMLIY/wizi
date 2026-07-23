'use client';

import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { GlassCard } from './GlassCard';

const QUOTES = [
  {
    body: 'WIZI saved me 18 minutes on my commute today. It re-routed me before I even saw the jam on Google.',
    name: 'Maya R.',
    role: 'Uber Driver · San Francisco',
  },
  {
    body: 'The AI assistant is the first one that actually understands what I mean. Asked it for "cheap gas not on the highway" and it just did it.',
    name: 'Jordan K.',
    role: 'Software Engineer · Austin',
  },
  {
    body: "The map looks like science fiction. My passengers can't stop asking what app it is.",
    name: 'Priya M.',
    role: 'Lyft Driver · Brooklyn',
  },
  {
    body: "I report a hazard, hundreds of people see it. It's the friendliest community of any app I use.",
    name: 'Tom B.',
    role: 'Daily commuter · Tel Aviv',
  },
  {
    body: 'Voice control while driving is finally a solved problem. I never touch the screen anymore.',
    name: 'Aisha N.',
    role: 'Sales rep · London',
  },
  {
    body: "I've been a Waze user for 10 years. Switched to WIZI two weeks ago. Not going back.",
    name: 'Diego F.',
    role: 'Truck driver · Madrid',
  },
];

export function Testimonials() {
  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-neon">Drivers say</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Loved by drivers in <span className="text-gradient">92 countries.</span>
          </h2>
          <div className="mt-4 flex items-center gap-3 text-white/70">
            <div className="flex">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} size={18} fill="#FFB020" stroke="#FFB020" />
              ))}
            </div>
            <span className="text-sm">4.9 average — 41,200+ reviews on Google Play</span>
          </div>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {QUOTES.map((q, i) => (
            <motion.div
              key={q.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
            >
              <GlassCard className="h-full p-6 flex flex-col">
                <div className="flex mb-4">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={14} fill="#FFB020" stroke="#FFB020" />
                  ))}
                </div>
                <p className="text-white/85 leading-relaxed">&ldquo;{q.body}&rdquo;</p>
                <div className="mt-6 pt-4 border-t border-white/10">
                  <div className="font-semibold text-sm">{q.name}</div>
                  <div className="text-xs text-white/55">{q.role}</div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
