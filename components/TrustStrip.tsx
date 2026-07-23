const PARTNERS = [
  'TechCrunch',
  'The Verge',
  'Wired',
  'Fast Company',
  'Engadget',
  'Product Hunt',
  'a16z',
  'Y Combinator',
];

export function TrustStrip() {
  return (
    <section className="py-10 border-y border-white/5">
      <div className="mx-auto max-w-7xl px-4">
        <p className="text-center text-xs uppercase tracking-[0.2em] text-white/50">
          Trusted by drivers, featured everywhere
        </p>
        <div className="mt-8 overflow-hidden">
          <div className="flex w-max gap-12 animate-marquee items-center">
            {[...PARTNERS, ...PARTNERS].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="font-display text-lg md:text-xl font-semibold text-white/40 hover:text-white/80 transition-colors whitespace-nowrap"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
