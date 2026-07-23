'use client';

import { motion } from 'framer-motion';
import { Brain, Map, MessageCircle, Mic, Radio, Route, ShieldAlert, Wifi, Zap } from 'lucide-react';
import { GlassCard } from './GlassCard';

const FEATURES = [
  {
    icon: Brain,
    title: 'Predictive AI routing',
    body: 'On-device traffic model reroutes you around jams before they happen, learning your driving habits over time.',
    accent: '#00E0FF',
  },
  {
    icon: Radio,
    title: 'Live community reports',
    body: 'Police, accidents, hazards, and cameras — broadcast in real-time from every driver around you.',
    accent: '#7A5BFF',
  },
  {
    icon: Mic,
    title: 'Voice-first co-pilot',
    body: '"Find cheap gas under $4." "Avoid the highway." WIZI handles it. Always hands-free.',
    accent: '#FF3DD0',
  },
  {
    icon: Map,
    title: 'Beautiful real maps',
    body: 'A real MapLibre map with a custom WIZI dark style, traffic heatmap, and report pins — no API key needed.',
    accent: '#1EE0A6',
  },
  {
    icon: Route,
    title: 'Smarter alternatives',
    body: 'Compare routes side-by-side with live ETA, traffic level, and CO₂ estimate.',
    accent: '#FFB020',
  },
  {
    icon: Wifi,
    title: 'Offline-ready',
    body: 'Download entire regions for turn-by-turn navigation without a signal — perfect for road trips.',
    accent: '#5BC8FF',
  },
  {
    icon: ShieldAlert,
    title: 'Safety alerts',
    body: 'Speed limit warnings, dangerous turns, school zones, and accident-prone areas, surfaced before you reach them.',
    accent: '#FF4E6B',
  },
  {
    icon: Zap,
    title: 'EV mode',
    body: 'Route through real-time charger availability with smart range-aware stops.',
    accent: '#FFB020',
  },
  {
    icon: MessageCircle,
    title: 'Group driving',
    body: 'Share your live trip, drive in convoy with friends, and chat without leaving the map.',
    accent: '#7A5BFF',
  },
];

export function FeatureGrid() {
  return (
    <section id="features" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-[0.2em] text-neon">Features</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Built for the way you <span className="text-gradient">actually drive.</span>
          </h2>
          <p className="mt-4 text-white/65 text-lg">
            Every feature designed around one question: how do we make your next drive shorter, safer,
            and more pleasant than your last one?
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              >
                <GlassCard className="group h-full p-6 hover:border-white/20 transition-all hover:-translate-y-1">
                  <div
                    className="inline-grid h-12 w-12 place-items-center rounded-xl border"
                    style={{
                      background: `${f.accent}1A`,
                      borderColor: `${f.accent}40`,
                      boxShadow: `0 0 24px ${f.accent}40`,
                    }}
                  >
                    <Icon size={22} style={{ color: f.accent }} />
                  </div>
                  <h3 className="mt-5 text-xl font-display font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-white/65 leading-relaxed">{f.body}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
