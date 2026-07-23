import { cn } from '@/lib/cn';

interface Props {
  className?: string;
  small?: boolean;
}

/**
 * Stylized SVG map preview. Used only in marketing sections (hero phone,
 * community block) to keep the landing page snappy and SSR-friendly.
 */
export function MapPreview({ className, small }: Props) {
  return (
    <svg
      viewBox="0 0 360 760"
      className={cn('h-full w-full', className)}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden
    >
      <defs>
        <linearGradient id="map-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0A1024" />
          <stop offset="55%" stopColor="#10182E" />
          <stop offset="100%" stopColor="#1A2440" />
        </linearGradient>
        <linearGradient id="route-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5BE9FF" />
          <stop offset="100%" stopColor="#00E0FF" />
        </linearGradient>
        <radialGradient id="user-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#00E0FF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#00E0FF" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="360" height="760" fill="url(#map-bg)" />

      <g opacity="0.32">
        <rect x="20" y="80" width="120" height="90" rx="14" fill="#1E2A4A" />
        <rect x="160" y="100" width="100" height="70" rx="12" fill="#1E2A4A" />
        <rect x="270" y="60" width="80" height="120" rx="14" fill="#1E2A4A" />
        <rect x="40" y="220" width="110" height="140" rx="14" fill="#1E2A4A" />
        <rect x="180" y="240" width="160" height="80" rx="12" fill="#1E2A4A" />
        <rect x="200" y="350" width="140" height="170" rx="14" fill="#1E2A4A" />
        <rect x="20" y="390" width="160" height="110" rx="14" fill="#1E2A4A" />
        <rect x="60" y="540" width="120" height="120" rx="12" fill="#1E2A4A" />
        <rect x="210" y="560" width="120" height="160" rx="14" fill="#1E2A4A" />
      </g>

      <g stroke="#2A3760" strokeWidth="1.4" opacity="0.6">
        <path d="M0 200 L360 200" />
        <path d="M0 350 L360 350" />
        <path d="M0 520 L360 520" />
        <path d="M0 660 L360 660" />
        <path d="M120 0 L120 760" />
        <path d="M250 0 L250 760" />
      </g>

      <g stroke="#3C4A7A" strokeWidth="6" opacity="0.6" strokeLinecap="round">
        <path d="M0 440 Q 180 410 360 440" />
      </g>

      <path
        d="M180 720 Q 180 600 140 540 Q 100 470 130 420 Q 170 360 220 320 Q 270 280 240 200 Q 220 140 180 80"
        fill="none"
        stroke="#00E0FF"
        strokeOpacity="0.18"
        strokeWidth="20"
        strokeLinecap="round"
      />
      <path
        d="M180 720 Q 180 600 140 540 Q 100 470 130 420 Q 170 360 220 320 Q 270 280 240 200 Q 220 140 180 80"
        fill="none"
        stroke="url(#route-grad)"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      <circle cx="180" cy="720" r="32" fill="url(#user-glow)" />
      <circle cx="180" cy="720" r="10" fill="#00E0FF" stroke="#031018" strokeWidth="3" />

      <g transform="translate(180,80)">
        <circle r="14" fill="#031018" stroke="#00E0FF" strokeWidth="2.5" />
        <path d="M-4 -4 L4 -4 L4 4 L-4 4 Z" fill="#00E0FF" />
      </g>

      {!small ? (
        <>
          <ReportPin x={90} y={320} color="#FF4E6B" emoji="!" />
          <ReportPin x={270} y={250} color="#3D7BFF" emoji="P" />
          <ReportPin x={250} y={490} color="#FFB020" emoji="~" />
        </>
      ) : null}
    </svg>
  );
}

function ReportPin({ x, y, color, emoji }: { x: number; y: number; color: string; emoji: string }) {
  return (
    <g transform={`translate(${x},${y})`}>
      <circle r="20" fill={`${color}33`} />
      <circle r="13" fill="#031018" stroke={color} strokeWidth="2.5" />
      <text textAnchor="middle" y="4.5" fontSize="13" fontWeight="700" fill={color} fontFamily="system-ui">
        {emoji}
      </text>
    </g>
  );
}
