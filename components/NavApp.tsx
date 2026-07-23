'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Crosshair,
  Flag,
  Megaphone,
  Mic,
  Navigation2,
  Search,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { WebMap } from './WebMap';
import { LiveMap } from './LiveMap';
import {
  CATEGORY_META,
  HOME,
  POIS,
  Poi,
  REPORT_META,
  Report,
  ReportType,
  Route,
  VehicleState,
  buildRoute,
  etaClock,
  fmtDistance,
  fmtDuration,
  makeReport,
  sampleRoute,
  searchPois,
} from '@/lib/navsim';
import { hasLiveMap } from '@/lib/project';
import { useSpeechRecognition, useTextToSpeech } from '@/lib/useSpeech';

const REPORT_TYPES: ReportType[] = ['police', 'accident', 'traffic', 'hazard', 'camera', 'closure'];
const SPEED_MPS = 13.3;

export function NavApp() {
  const [query, setQuery] = useState('');
  const [destination, setDestination] = useState<Poi | null>(null);
  const [route, setRoute] = useState<Route | null>(null);
  const [vehicle, setVehicle] = useState<VehicleState | null>(null);
  const [navigating, setNavigating] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [reports, setReports] = useState<Report[]>([]);
  const [reportOpen, setReportOpen] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);

  const useRealMap = hasLiveMap && !mapFailed;

  const tts = useTextToSpeech();
  const lastSpokenStep = useRef<number>(-1);
  const rafRef = useRef<number | null>(null);
  const traveledRef = useRef(0);
  const lastTsRef = useRef(0);

  const results = useMemo(() => searchPois(query), [query]);

  const selectDestination = useCallback((poi: Poi) => {
    const r = buildRoute(HOME, poi);
    setDestination(poi);
    setRoute(r);
    setVehicle(sampleRoute(r, 0));
    setNavigating(false);
    setSearchOpen(false);
    setQuery('');
    traveledRef.current = 0;
  }, []);

  const startNavigation = useCallback(() => {
    if (!route) return;
    setNavigating(true);
    lastSpokenStep.current = -1;
    traveledRef.current = 0;
    lastTsRef.current = 0;
    if (destination) tts.speak(`Starting navigation to ${destination.name}.`);
  }, [route, destination, tts]);

  const stopNavigation = useCallback(() => {
    setNavigating(false);
    tts.stop();
    if (route) {
      setVehicle(sampleRoute(route, 0));
      traveledRef.current = 0;
    }
  }, [route, tts]);

  const fileReport = useCallback(
    (type: ReportType) => {
      const pos = vehicle?.pos ?? { x: 500, y: 520 };
      setReports((rs) => [makeReport(type, pos, Date.now()), ...rs].slice(0, 24));
      setReportOpen(false);
      tts.speak(`${REPORT_META[type].label} reported. Thanks for keeping drivers safe.`);
    },
    [vehicle, tts]
  );

  useEffect(() => {
    if (!navigating || !route) return;
    const tick = (ts: number) => {
      if (!lastTsRef.current) lastTsRef.current = ts;
      const dt = (ts - lastTsRef.current) / 1000;
      lastTsRef.current = ts;
      traveledRef.current += dt * SPEED_MPS * 6;
      const state = sampleRoute(route, traveledRef.current);
      setVehicle(state);
      if (state.stepIndex !== lastSpokenStep.current) {
        lastSpokenStep.current = state.stepIndex;
        const step = route.steps[state.stepIndex];
        if (step) tts.speak(step.instruction);
      }
      if (state.done) {
        setNavigating(false);
        tts.speak('You have arrived. Welcome to your destination.');
        return;
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      lastTsRef.current = 0;
    };
  }, [navigating, route, tts]);

  const onVoice = useCallback(
    (text: string) => {
      setQuery(text);
      const found = searchPois(text);
      if (found[0]) selectDestination(found[0]);
    },
    [selectDestination]
  );
  const rec = useSpeechRecognition(onVoice);

  const currentStep = route && vehicle ? route.steps[vehicle.stepIndex] : null;
  const speedKmh = navigating ? Math.round(SPEED_MPS * 3.6) : 0;

  return (
    <div className="relative h-[100svh] w-full overflow-hidden bg-bg-900">
      {useRealMap ? (
        <LiveMap
          route={route}
          vehicle={vehicle ? { pos: vehicle.pos, heading: vehicle.heading } : null}
          destination={destination}
          pois={POIS}
          reports={reports}
          navigating={navigating}
          onPickPoi={selectDestination}
          onError={() => setMapFailed(true)}
        />
      ) : (
        <WebMap
          route={route}
          vehicle={vehicle ? { pos: vehicle.pos, heading: vehicle.heading } : null}
          destination={destination}
          pois={POIS}
          reports={reports}
          navigating={navigating}
          onPickPoi={selectDestination}
        />
      )}

      <div className="absolute left-4 top-20 z-10 rounded-full glass px-2.5 py-1 text-[10px] uppercase tracking-wider text-white/60">
        {useRealMap ? 'Live map · OSM' : 'Sim map'}
      </div>

      <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-bg-900 to-transparent" />

      {/* TOP BAR */}
      <div className="absolute inset-x-0 top-0 p-4">
        <div className="mx-auto max-w-3xl flex items-center gap-3">
          <Link href="/" className="grid h-11 w-11 shrink-0 place-items-center rounded-full glass-strong text-white/80 hover:text-white" aria-label="Home">
            <ArrowLeft size={18} />
          </Link>

          {!navigating ? (
            <button onClick={() => setSearchOpen(true)} className="glass-strong flex h-12 flex-1 items-center gap-3 rounded-full px-4 text-left">
              <Search size={18} className="text-neon" />
              <span className="text-white/60 flex-1">{destination ? destination.name : 'Where to?'}</span>
              <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-neon text-bg-900">
                <Mic size={15} />
              </span>
            </button>
          ) : (
            <div className="glass-strong flex h-12 flex-1 items-center gap-2 rounded-full px-4">
              <span className="h-2 w-2 rounded-full bg-success animate-pulseGlow" />
              <span className="text-sm text-white/80 truncate">Navigating · {destination?.name}</span>
            </div>
          )}

          <Link href="/ai" className="grid h-11 w-11 shrink-0 place-items-center rounded-full glass-strong text-neon hover:scale-105 transition-transform" aria-label="AI assistant">
            <Sparkles size={18} />
          </Link>
        </div>
      </div>

      {/* TURN-BY-TURN */}
      {navigating && currentStep ? (
        <div className="absolute inset-x-0 top-20 px-4">
          <div className="mx-auto max-w-3xl glass-strong rounded-2xl p-4 shadow-glow">
            <div className="flex items-center gap-4">
              <div className="grid h-14 w-14 place-items-center rounded-xl bg-neon/20 ring-1 ring-neon/40">
                <ManeuverGlyph maneuver={currentStep.maneuver} />
              </div>
              <div className="min-w-0">
                <div className="font-display text-3xl font-bold leading-none">
                  {fmtDistance(
                    Math.max(0, (route?.steps[vehicle!.stepIndex + 1]?.at ?? route!.distance) - vehicle!.metersTraveled)
                  )}
                </div>
                <div className="text-sm text-white/75 mt-1 truncate">{currentStep.instruction}</div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {/* RIGHT CONTROLS */}
      <div className="absolute right-4 top-1/2 -translate-y-1/2 flex flex-col gap-2">
        <ControlBtn icon={<Crosshair size={18} />} onClick={() => route && setVehicle(sampleRoute(route, traveledRef.current))} />
        <ControlBtn icon={tts.enabled ? <Volume2 size={18} /> : <VolumeX size={18} />} onClick={() => tts.setEnabled(!tts.enabled)} active={tts.enabled} />
        <ControlBtn icon={<Megaphone size={18} />} onClick={() => setReportOpen(true)} />
      </div>

      {/* SPEED */}
      {navigating ? (
        <div className="absolute bottom-44 left-4 grid h-20 w-20 place-items-center rounded-full glass-strong shadow-glow">
          <div className="font-display text-2xl font-bold leading-none">{speedKmh}</div>
          <div className="text-[10px] text-white/60">km/h</div>
        </div>
      ) : null}

      {/* BOTTOM PANEL */}
      <div className="absolute inset-x-0 bottom-0 p-4">
        <div className="mx-auto max-w-3xl">
          {route && destination ? (
            navigating ? (
              <div className="glass-strong rounded-2xl p-4 shadow-glow">
                <div className="flex items-center">
                  <Metric label="ETA" value={etaClock(vehicle?.secondsRemaining ?? 0)} />
                  <Divider />
                  <Metric label="Time" value={fmtDuration(vehicle?.secondsRemaining ?? 0)} />
                  <Divider />
                  <Metric label="Left" value={fmtDistance(vehicle?.metersRemaining ?? 0)} />
                  <button onClick={stopNavigation} className="ml-auto flex items-center gap-1.5 rounded-full bg-danger px-5 h-11 font-bold text-white">
                    <X size={16} /> End
                  </button>
                </div>
              </div>
            ) : (
              <div className="glass-strong rounded-2xl p-4">
                <div className="flex items-center gap-3">
                  <div className="grid h-12 w-12 place-items-center rounded-xl" style={{ background: `${CATEGORY_META[destination.category].color}22` }}>
                    <span className="text-xl">{CATEGORY_META[destination.category].emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-semibold truncate">{destination.name}</div>
                    <div className="text-sm text-white/60">
                      {fmtDistance(route.distance)} · {fmtDuration(route.duration)} · {CATEGORY_META[destination.category].label}
                    </div>
                  </div>
                </div>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => {
                      setRoute(null);
                      setDestination(null);
                      setVehicle(null);
                    }}
                    className="h-12 px-5 rounded-full bg-white/5 border border-white/10 text-white/80 hover:bg-white/10"
                  >
                    Clear
                  </button>
                  <button onClick={startNavigation} className="flex-1 h-12 rounded-full font-bold text-bg-900 bg-gradient-to-br from-neon-soft via-neon to-neon-deep shadow-glow flex items-center justify-center gap-2">
                    <Navigation2 size={18} /> Start navigation
                  </button>
                </div>
              </div>
            )
          ) : (
            <QuickRow onPick={selectDestination} />
          )}
        </div>
      </div>

      {/* SEARCH SHEET */}
      {searchOpen ? (
        <div className="absolute inset-0 z-30">
          <div className="absolute inset-0 bg-black/60" onClick={() => setSearchOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl glass-strong p-4 pb-8 max-h-[80%] overflow-auto">
            <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-white/20" />
            <div className="flex items-center gap-2 rounded-full bg-black/30 border border-white/12 px-4 h-12">
              <Search size={18} className="text-neon" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search places, categories…"
                className="flex-1 bg-transparent text-white placeholder:text-white/30 focus:outline-none"
              />
              <button
                onClick={() => (rec.listening ? rec.stop() : rec.start())}
                className={`grid h-9 w-9 place-items-center rounded-full ${rec.listening ? 'bg-danger text-white animate-pulse' : 'bg-white/10 text-white/80'}`}
                title={rec.supported ? 'Voice search' : 'Voice not supported in this browser'}
              >
                <Mic size={15} />
              </button>
            </div>

            <div className="mt-4 grid grid-cols-4 gap-2">
              {(['gas', 'ev', 'parking', 'coffee', 'food', 'shop', 'transit', 'work'] as const).map((cat) => (
                <button key={cat} onClick={() => setQuery(cat)} className="rounded-xl glass p-2.5 flex flex-col items-center gap-1 hover:border-white/20">
                  <span className="text-lg">{CATEGORY_META[cat].emoji}</span>
                  <span className="text-[11px] text-white/70">{CATEGORY_META[cat].label}</span>
                </button>
              ))}
            </div>

            <div className="mt-4 space-y-2">
              {results.map((p) => (
                <button key={p.id} onClick={() => selectDestination(p)} className="w-full flex items-center gap-3 rounded-xl glass p-3 text-left hover:border-white/20">
                  <div className="grid h-10 w-10 place-items-center rounded-lg" style={{ background: `${CATEGORY_META[p.category].color}22` }}>
                    <span>{CATEGORY_META[p.category].emoji}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">{p.name}</div>
                    <div className="text-xs text-white/55">{p.area}</div>
                  </div>
                  <ArrowRight size={16} className="text-white/40" />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* REPORT SHEET */}
      {reportOpen ? (
        <div className="absolute inset-0 z-40">
          <div className="absolute inset-0 bg-black/60" onClick={() => setReportOpen(false)} />
          <div className="absolute inset-x-0 bottom-0 rounded-t-3xl glass-strong p-4 pb-8">
            <div className="mx-auto mb-3 h-1 w-12 rounded-full bg-white/20" />
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Report on your route</h3>
              <span className="text-xs text-white/50">Shared with nearby drivers</span>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {REPORT_TYPES.map((t) => {
                const meta = REPORT_META[t];
                return (
                  <button
                    key={t}
                    onClick={() => fileReport(t)}
                    className="rounded-2xl glass p-4 flex flex-col items-center gap-2 hover:border-white/25 active:scale-95 transition-transform"
                    style={{ borderColor: `${meta.color}40` }}
                  >
                    <span className="grid h-12 w-12 place-items-center rounded-full text-2xl" style={{ background: `${meta.color}22` }}>
                      {meta.emoji}
                    </span>
                    <span className="text-sm font-medium">{meta.label}</span>
                  </button>
                );
              })}
            </div>
            <p className="mt-4 text-center text-xs text-white/45">Reports drop a live pin at your current position and auto-expire.</p>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function QuickRow({ onPick }: { onPick: (p: Poi) => void }) {
  const quick = POIS.filter((p) => ['work', 'gas1', 'ev1', 'coffee1', 'shop1'].includes(p.id));
  return (
    <div className="glass-strong rounded-2xl p-3">
      <div className="flex items-center gap-2 px-1 pb-2">
        <Sparkles size={13} className="text-neon" />
        <span className="text-xs uppercase tracking-wider text-white/55">Quick destinations</span>
      </div>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {quick.map((p) => (
          <button key={p.id} onClick={() => onPick(p)} className="shrink-0 flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-4 h-11 hover:bg-white/10">
            <span>{CATEGORY_META[p.category].emoji}</span>
            <span className="text-sm">{p.name.split(' — ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center px-1">
      <div className="text-[10px] uppercase tracking-wider text-white/55">{label}</div>
      <div className="font-display font-bold text-lg">{value}</div>
    </div>
  );
}

function Divider() {
  return <div className="h-7 w-px bg-white/10 mx-3" />;
}

function ControlBtn({ icon, onClick, active }: { icon: React.ReactNode; onClick?: () => void; active?: boolean }) {
  return (
    <button onClick={onClick} className={`grid h-12 w-12 place-items-center rounded-full glass-strong transition-colors ${active ? 'text-neon' : 'text-white/80'} hover:text-white`}>
      {icon}
    </button>
  );
}

function ManeuverGlyph({ maneuver }: { maneuver: string }) {
  const cls = 'text-neon';
  if (maneuver === 'left') return <ArrowLeft className={cls} size={26} />;
  if (maneuver === 'right') return <ArrowRight className={cls} size={26} />;
  if (maneuver === 'arrive') return <Flag className={cls} size={24} />;
  return <ArrowUp className={cls} size={26} />;
}
