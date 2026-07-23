'use client';

import { CATEGORY_META, Poi, Pt, REPORT_META, Report, Route } from '@/lib/navsim';

interface Props {
  route: Route | null;
  vehicle: { pos: Pt; heading: number } | null;
  destination: Poi | null;
  pois: Poi[];
  reports: Report[];
  navigating: boolean;
  onPickPoi?: (poi: Poi) => void;
}

/**
 * SVG fallback map. Renders a stylised city, the active route with a neon glow,
 * report pins, POIs, and an animated vehicle puck. No tokens, no network — the
 * offline fallback for the MapLibre live map.
 */
export function WebMap({ route, vehicle, destination, pois, reports, navigating, onPickPoi }: Props) {
  const routeD = route ? toPath(route.points) : '';

  return (
    <svg viewBox="0 0 1000 1000" className="absolute inset-0 h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="wm-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A1024" />
          <stop offset="55%" stopColor="#10182E" />
          <stop offset="100%" stopColor="#1A2440" />
        </linearGradient>
        <linearGradient id="wm-route" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#5BE9FF" />
          <stop offset="100%" stopColor="#00E0FF" />
        </linearGradient>
        <radialGradient id="wm-puck" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00E0FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00E0FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="1000" height="1000" fill="url(#wm-bg)" />

      <g opacity="0.32">
        {BLOCKS.map((b, i) => (
          <rect key={i} x={b[0]} y={b[1]} width={b[2]} height={b[3]} rx="16" fill="#1E2A4A" />
        ))}
      </g>

      <g stroke="#2A3760" strokeWidth="2" opacity="0.55">
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 100} x2="1000" y2={i * 100} />
        ))}
        {Array.from({ length: 11 }).map((_, i) => (
          <line key={`v${i}`} x1={i * 100} y1="0" x2={i * 100} y2="1000" />
        ))}
      </g>

      <g stroke="#3C4A7A" strokeWidth="7" opacity="0.6" strokeLinecap="round">
        <line x1="0" y1="540" x2="1000" y2="540" />
        <line x1="500" y1="0" x2="500" y2="1000" />
      </g>

      {route ? (
        <>
          <path d={routeD} fill="none" stroke="#00E0FF" strokeOpacity="0.18" strokeWidth="26" strokeLinecap="round" strokeLinejoin="round" />
          <path d={routeD} fill="none" stroke="url(#wm-route)" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
        </>
      ) : null}

      {pois.map((p) => {
        const meta = CATEGORY_META[p.category];
        const isDest = destination?.id === p.id;
        if (p.category === 'home') return null;
        return (
          <g key={p.id} transform={`translate(${p.x},${p.y})`} onClick={() => onPickPoi?.(p)} style={{ cursor: onPickPoi ? 'pointer' : 'default' }}>
            <circle r={isDest ? 22 : 15} fill={`${meta.color}2A`} />
            <circle r={isDest ? 15 : 11} fill="#05070C" stroke={meta.color} strokeWidth="2.5" />
            <text textAnchor="middle" y="5" fontSize={isDest ? 14 : 11}>
              {meta.emoji}
            </text>
          </g>
        );
      })}

      {destination ? (
        <g transform={`translate(${destination.x},${destination.y})`}>
          <circle r="30" fill="none" stroke="#00E0FF" strokeWidth="2" opacity="0.5">
            <animate attributeName="r" values="22;34;22" dur="2s" repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.6;0;0.6" dur="2s" repeatCount="indefinite" />
          </circle>
        </g>
      ) : null}

      {vehicle ? (
        <g transform={`translate(${vehicle.pos.x},${vehicle.pos.y})`}>
          <circle r="34" fill="url(#wm-puck)" />
          <g transform={`rotate(${vehicle.heading})`}>
            <path d="M0 -16 L11 12 L0 5 L-11 12 Z" fill="#00E0FF" stroke="#05070C" strokeWidth="2.5" strokeLinejoin="round" />
          </g>
        </g>
      ) : null}

      {reports.length === 0 && !navigating ? (
        <>
          <AmbientPin x={330} y={360} color="#FF4E6B" label="!" />
          <AmbientPin x={640} y={470} color="#3D7BFF" label="P" />
          <AmbientPin x={760} y={250} color="#FFB020" label="~" />
        </>
      ) : null}

      {reports.map((r) => {
        const meta = REPORT_META[r.type];
        return (
          <g key={r.id} transform={`translate(${r.pos.x},${r.pos.y})`}>
            <circle r="22" fill={`${meta.color}30`}>
              <animate attributeName="r" values="18;26;18" dur="2.2s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="0.5;0.1;0.5" dur="2.2s" repeatCount="indefinite" />
            </circle>
            <circle r="15" fill="#05070C" stroke={meta.color} strokeWidth="2.5" />
            <text textAnchor="middle" y="6" fontSize="16">
              {meta.emoji}
            </text>
          </g>
        );
      })}
    </svg>
  );
}

function AmbientPin({ x, y, color, label }: { x: number; y: number; color: string; label: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r="18" fill={`${color}33`} />
      <circle r="12" fill="#05070C" stroke={color} strokeWidth="2.5" />
      <text textAnchor="middle" y="4.5" fontSize="13" fontWeight="700" fill={color}>
        {label}
      </text>
    </g>
  );
}

function toPath(points: Pt[]): string {
  if (points.length < 2) return '';
  const r = 18;
  let d = `M ${points[0].x} ${points[0].y}`;
  for (let i = 1; i < points.length - 1; i++) {
    const prev = points[i - 1];
    const cur = points[i];
    const next = points[i + 1];
    const a = shorten(cur, prev, r);
    const b = shorten(cur, next, r);
    d += ` L ${a.x} ${a.y} Q ${cur.x} ${cur.y} ${b.x} ${b.y}`;
  }
  const last = points[points.length - 1];
  d += ` L ${last.x} ${last.y}`;
  return d;
}

function shorten(from: Pt, toward: Pt, by: number): Pt {
  const dx = toward.x - from.x;
  const dy = toward.y - from.y;
  const len = Math.hypot(dx, dy) || 1;
  const t = Math.min(by, len / 2) / len;
  return { x: from.x + dx * t, y: from.y + dy * t };
}

const BLOCKS: Array<[number, number, number, number]> = [
  [40, 60, 180, 140],
  [260, 80, 160, 120],
  [560, 60, 140, 160],
  [740, 90, 200, 150],
  [60, 260, 160, 200],
  [280, 280, 160, 120],
  [600, 300, 180, 110],
  [820, 320, 130, 180],
  [80, 600, 180, 160],
  [300, 640, 150, 140],
  [560, 640, 160, 120],
  [780, 640, 160, 180],
  [120, 820, 220, 120],
  [420, 840, 200, 110],
  [700, 850, 200, 100],
];
