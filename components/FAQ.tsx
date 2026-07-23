'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { GlassCard } from './GlassCard';

const QUESTIONS = [
  {
    q: 'Is WIZI really free?',
    a: 'Yes — the core navigation, community reports, voice, and maps are free forever. Pro unlocks the AI co-pilot and worldwide offline regions for $4.99/month.',
  },
  {
    q: 'Is it available on iPhone?',
    a: 'Android first. iOS is in private beta — you can join the waitlist from the download page.',
  },
  {
    q: 'How is WIZI different from Waze or Google Maps?',
    a: 'Two big things: (1) an AI co-pilot that takes natural-language requests like "find cheap gas not on the highway" and (2) on-device traffic prediction — we reroute you before the jam appears, not after.',
  },
  {
    q: 'What data do you collect?',
    a: 'Only what we need: anonymized trip telemetry to keep the traffic model accurate, plus the reports you choose to submit. We never sell data.',
  },
  {
    q: 'Does Android Auto work?',
    a: 'Yes — WIZI supports Android Auto natively, with the full map, turn-by-turn, and voice assistant.',
  },
  {
    q: 'Can I drive offline?',
    a: 'Yes. Download regions ahead of time and you get full turn-by-turn navigation without a signal. Pro users get unlimited regions.',
  },
];

export function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section className="py-24 md:py-32">
      <div className="mx-auto max-w-4xl px-4">
        <div className="text-center">
          <div className="text-xs uppercase tracking-[0.2em] text-neon">FAQ</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold tracking-tight">
            Questions? <span className="text-gradient">Answers.</span>
          </h2>
        </div>

        <div className="mt-12 space-y-3">
          {QUESTIONS.map((q, i) => {
            const isOpen = open === i;
            return (
              <GlassCard key={q.q} className={`px-5 transition-all ${isOpen ? 'shadow-glowSoft' : ''}`}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  className="w-full py-5 flex items-center justify-between gap-4 text-left"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-lg">{q.q}</span>
                  <ChevronDown
                    size={20}
                    className={`text-white/60 transition-transform ${isOpen ? 'rotate-180 text-neon' : ''}`}
                  />
                </button>
                <div
                  className={`grid transition-[grid-template-rows] duration-300 ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <p className="pb-5 text-white/70 leading-relaxed">{q.a}</p>
                  </div>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
