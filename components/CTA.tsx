import { Apple, ArrowRight } from 'lucide-react';
import { Button } from './Button';

export function CTA() {
  return (
    <section id="download" className="py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-4">
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-bg-800">
          <div
            className="absolute inset-0 -m-20 opacity-50 blur-3xl"
            style={{
              background:
                'conic-gradient(from 180deg at 50% 50%, #00E0FF 0deg, #7A5BFF 120deg, #FF3DD0 240deg, #00E0FF 360deg)',
            }}
          />
          <div className="absolute inset-0 hero-grid opacity-40" />

          <div className="relative px-6 py-16 md:py-24 text-center">
            <h2 className="font-display text-4xl md:text-6xl font-bold tracking-tight max-w-3xl mx-auto">
              Ready for the <span className="text-gradient">smartest drive</span> of your life?
            </h2>
            <p className="mt-5 text-lg text-white/70 max-w-xl mx-auto">
              Join 1.2 million drivers. WIZI is free, ad-free, and ready in 30 seconds.
            </p>

            <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
              <StoreBadge
                store="Google Play"
                tag="GET IT ON"
                href={
                  process.env.NEXT_PUBLIC_PLAY_STORE_URL ??
                  'https://play.google.com/store/apps/details?id=com.wizi.navigation'
                }
                icon={
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3 20.5V3.5a1 1 0 0 1 1.5-.87l14 8.5a1 1 0 0 1 0 1.74l-14 8.5A1 1 0 0 1 3 20.5Z" />
                  </svg>
                }
              />
              <StoreBadge store="App Store" tag="COMING SOON" href="#" icon={<Apple size={20} />} muted />
            </div>

            <div className="mt-10">
              <Button href="/app" size="lg" iconRight={<ArrowRight size={18} />}>
                Or try the web app — no install
              </Button>
            </div>

            <div className="mt-8 text-xs text-white/45">
              No ads · No tracking · 30-day free Pro trial · Cancel anytime
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function StoreBadge({
  store,
  tag,
  href,
  icon,
  muted,
}: {
  store: string;
  tag: string;
  href: string;
  icon: React.ReactNode;
  muted?: boolean;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex items-center gap-3 rounded-2xl px-5 py-3 border transition-all ${
        muted
          ? 'border-white/10 bg-white/5 text-white/60'
          : 'border-white/20 bg-black/40 hover:border-white/40 hover:bg-black/60'
      }`}
    >
      <span className="text-white">{icon}</span>
      <span className="text-left leading-tight">
        <span className="block text-[10px] uppercase tracking-wider text-white/60">{tag}</span>
        <span className="block text-base font-semibold">{store}</span>
      </span>
    </a>
  );
}
