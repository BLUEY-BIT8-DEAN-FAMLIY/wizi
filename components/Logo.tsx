import { cn } from '@/lib/cn';

interface Props {
  size?: number;
  showText?: boolean;
  className?: string;
}

export function Logo({ size = 40, showText = true, className }: Props) {
  return (
    <div className={cn('flex items-center gap-3', className)}>
      <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg" aria-label="WIZI">
        <defs>
          <linearGradient id="wizi-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5BE9FF" />
            <stop offset="50%" stopColor="#00E0FF" />
            <stop offset="100%" stopColor="#7A5BFF" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#wizi-grad)" />
        <path
          d="M14 22 L22 46 L32 30 L42 46 L50 22"
          stroke="#031018"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
      {showText ? (
        <span className="font-display font-bold tracking-tight" style={{ fontSize: size * 0.6 }}>
          WIZI
        </span>
      ) : null}
    </div>
  );
}
