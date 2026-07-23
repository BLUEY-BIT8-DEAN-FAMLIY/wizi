'use client';

import { motion } from 'framer-motion';
import { Mic, Send, Sparkles } from 'lucide-react';
import { GlassCard } from './GlassCard';

const CONVERSATION = [
  { role: 'user', text: 'Avoid traffic and find gas under $4 on the way home.' },
  {
    role: 'assistant',
    text: 'Rerouting via Bay Bridge — saves 8 min. Costco at $3.79 is 1.4 km off-route. Add as a stop?',
  },
  { role: 'user', text: 'Yes, and remind me to stop at the post office tomorrow.' },
  {
    role: 'assistant',
    text: "Done. Stopping at Costco in 12 min. I'll remind you about the post office at 9:00 AM.",
  },
];

const CAPABILITIES = [
  { icon: '🎙️', title: 'Voice-first', body: 'Speak naturally — no scripted commands.' },
  { icon: '🧠', title: 'Context-aware', body: 'Knows your route, time, and habits.' },
  { icon: '🔒', title: 'Private by design', body: 'Runs in your browser, no API keys.' },
  { icon: '🔌', title: 'Tool-using', body: 'Adds stops, sends ETA, books parking.' },
];

export function AIDemo() {
  return (
    <section id="ai" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.05fr] gap-12 lg:gap-16 items-center">
          <div>
            <div className="text-xs uppercase tracking-[0.2em] text-neon">AI co-pilot</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
              Talk to your map like it&apos;s a <span className="text-gradient">co-pilot,</span> not a search box.
            </h2>
            <p className="mt-5 text-lg text-white/65 max-w-xl">
              WIZI&apos;s assistant understands intent. It re-routes you, finds stops, schedules reminders, and
              confirms before it acts — like a great driver next to you.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-3">
              {CAPABILITIES.map((c) => (
                <GlassCard key={c.title} className="p-4">
                  <div className="text-xl">{c.icon}</div>
                  <div className="mt-2 font-semibold text-sm">{c.title}</div>
                  <div className="text-xs text-white/60 mt-1">{c.body}</div>
                </GlassCard>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <GlassCard strong className="p-5 md:p-6 shadow-card">
              <div className="flex items-center justify-between mb-5">
                <div className="flex items-center gap-3">
                  <div className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-violet">
                    <Sparkles size={16} className="text-bg-900" />
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-white/50">WIZI · ASSISTANT</div>
                    <div className="font-semibold flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-success animate-pulseGlow" />
                      Listening
                    </div>
                  </div>
                </div>
                <div className="text-xs text-white/40">9:41 AM</div>
              </div>

              <div className="space-y-3 max-h-[380px] overflow-hidden">
                {CONVERSATION.map((m, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 8 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 + i * 0.15 }}
                    className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[78%] rounded-2xl px-4 py-3 text-sm ${
                        m.role === 'user'
                          ? 'bg-gradient-to-br from-neon-soft to-neon text-bg-900 font-medium'
                          : 'bg-white/5 border border-white/10 text-white'
                      }`}
                    >
                      {m.text}
                    </div>
                  </motion.div>
                ))}
              </div>

              <div className="mt-5 flex items-center gap-2 rounded-full glass-strong px-4 py-2.5">
                <div className="text-sm text-white/50 flex-1">Ask anything…</div>
                <button aria-label="Voice" className="grid h-9 w-9 place-items-center rounded-full bg-white/10">
                  <Mic size={16} />
                </button>
                <button
                  aria-label="Send"
                  className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-neon text-bg-900"
                >
                  <Send size={16} />
                </button>
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
