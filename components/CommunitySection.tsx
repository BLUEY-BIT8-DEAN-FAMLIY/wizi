'use client';

import { motion } from 'framer-motion';
import { AlertTriangle, Camera, CarFront, Construction, ShieldAlert, ThumbsUp } from 'lucide-react';
import { GlassCard } from './GlassCard';
import { MapPreview } from './MapPreview';

const REPORT_TYPES = [
  { icon: ShieldAlert, label: 'Police', color: '#3D7BFF' },
  { icon: AlertTriangle, label: 'Accident', color: '#FF4E6B' },
  { icon: CarFront, label: 'Traffic', color: '#FFB020' },
  { icon: Construction, label: 'Closure', color: '#FF2D55' },
  { icon: Camera, label: 'Camera', color: '#7A5BFF' },
];

const ACTIVITY = [
  { type: 'Police', who: 'driver_47', where: 'Market St · 2 min ago', votes: 12 },
  { type: 'Traffic', who: 'green_jet', where: 'I-280 South · 4 min ago', votes: 28 },
];

export function CommunitySection() {
  return (
    <section id="community" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative aspect-square w-full max-w-[560px] mx-auto rounded-3xl overflow-hidden glow-ring"
          >
            <div className="absolute inset-0">
              <MapPreview />
            </div>

            <div className="absolute left-4 top-4 right-4">
              <GlassCard strong className="p-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success animate-pulseGlow" />
                    <span className="text-xs uppercase tracking-wider text-white/70">LIVE feed</span>
                  </div>
                  <span className="text-xs text-white/50">SF Bay · 48 active</span>
                </div>
              </GlassCard>
            </div>

            <div className="absolute left-4 bottom-4 right-4 space-y-2">
              {ACTIVITY.map((a, i) => (
                <motion.div
                  key={`${a.who}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.15 }}
                >
                  <GlassCard strong className="px-3 py-2 flex items-center gap-3">
                    <div className="grid h-8 w-8 place-items-center rounded-lg bg-neon/15">
                      <CarFront size={14} className="text-neon" />
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-semibold">{a.type}</div>
                      <div className="text-xs text-white/55">{a.where}</div>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-success">
                      <ThumbsUp size={12} />
                      {a.votes}
                    </div>
                  </GlassCard>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-neon">Community</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
              Every driver, looking out for <span className="text-gradient">every other.</span>
            </h2>
            <p className="mt-5 text-lg text-white/65 max-w-xl">
              Report once, save thousands of trips. WIZI&apos;s community has logged 92 million hazards and
              counting — and you get every relevant warning, in real-time.
            </p>

            <div className="mt-8 flex flex-wrap gap-2">
              {REPORT_TYPES.map((r) => {
                const Icon = r.icon;
                return (
                  <div
                    key={r.label}
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1.5"
                    style={{ background: `${r.color}1F`, borderColor: `${r.color}55` }}
                  >
                    <Icon size={14} style={{ color: r.color }} />
                    <span className="text-xs font-semibold" style={{ color: r.color }}>
                      {r.label}
                    </span>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 grid grid-cols-3 gap-4 max-w-md">
              <Stat value="480K" label="Reports / day" />
              <Stat value="92M" label="Total reports" />
              <Stat value="11 min" label="Avg. saved" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-3xl font-bold text-gradient">{value}</div>
      <div className="text-xs text-white/55 mt-1">{label}</div>
    </div>
  );
}
