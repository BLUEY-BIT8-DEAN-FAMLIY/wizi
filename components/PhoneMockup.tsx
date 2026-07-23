import { cn } from '@/lib/cn';
import { MapPreview } from './MapPreview';
import { Navigation, Sparkles, Volume2 } from 'lucide-react';

interface Props {
  className?: string;
}

export function PhoneMockup({ className }: Props) {
  return (
    <div
      className={cn(
        'relative aspect-[9/19] w-[280px] sm:w-[320px] md:w-[360px] rounded-[44px] p-3',
        'bg-gradient-to-b from-white/10 to-white/[0.03] border border-white/15 shadow-card',
        className
      )}
    >
      <div className="relative h-full w-full overflow-hidden rounded-[34px] bg-bg-900">
        <div className="absolute inset-x-0 top-0 z-30 flex h-8 items-center justify-between px-6 text-[10px] text-white/80">
          <span>9:41</span>
          <div className="flex items-center gap-1">
            <span>5G</span>
            <span>•</span>
            <span>97%</span>
          </div>
        </div>
        <div className="absolute left-1/2 top-1.5 z-40 h-5 w-24 -translate-x-1/2 rounded-b-2xl bg-black" />

        <MapPreview className="absolute inset-0" />

        <div className="absolute left-3 right-3 top-12 z-20 glass-strong rounded-2xl p-3">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-neon/20 ring-1 ring-neon/40">
              <Navigation size={22} className="text-neon" />
            </div>
            <div>
              <div className="font-display text-2xl font-bold leading-none">450 m</div>
              <div className="text-xs text-white/70 mt-1">Turn right onto Market St</div>
            </div>
          </div>
        </div>

        <div className="absolute right-3 top-44 z-20 grid h-16 w-16 place-items-center rounded-full glass-strong">
          <div className="font-display text-xl font-bold leading-none">62</div>
          <div className="text-[9px] text-white/60">km/h</div>
        </div>

        <div className="absolute inset-x-3 bottom-4 z-20 glass-strong rounded-2xl p-3">
          <div className="flex items-center justify-between text-center">
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wide text-white/60">ETA</div>
              <div className="font-display font-bold">9:52</div>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wide text-white/60">Time</div>
              <div className="font-display font-bold">11 min</div>
            </div>
            <div className="h-7 w-px bg-white/10" />
            <div className="flex-1">
              <div className="text-[10px] uppercase tracking-wide text-white/60">Distance</div>
              <div className="font-display font-bold">3.4 km</div>
            </div>
          </div>
          <div className="mt-3 flex items-center justify-between">
            <div className="flex gap-1.5">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                <Volume2 size={14} />
              </div>
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white/10">
                <Sparkles size={14} />
              </div>
            </div>
            <div className="rounded-full bg-danger px-4 py-1.5 text-xs font-bold text-white">End</div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-bg-900/40 via-transparent to-bg-900/40" />
      </div>
    </div>
  );
}
