import { cn } from '@/lib/cn';

interface Props {
  size?: number;
  className?: string;
}

export function WiziPayLogo({ size = 28, className }: Props) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <svg width={size} height={size} viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="wzp-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#5BE9FF" />
            <stop offset="50%" stopColor="#00E0FF" />
            <stop offset="100%" stopColor="#7A5BFF" />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="18" fill="url(#wzp-grad)" />
        <rect x="14" y="22" width="36" height="24" rx="5" fill="#031018" opacity="0.92" />
        <rect x="14" y="27" width="36" height="5" fill="url(#wzp-grad)" opacity="0.85" />
        <rect x="18" y="36" width="8" height="6" rx="1.5" fill="url(#wzp-grad)" />
      </svg>
      <div className="leading-none">
        <span className="font-display font-bold tracking-tight" style={{ fontSize: size * 0.5 }}>
          WIZI
        </span>
        <span className="font-display font-bold tracking-tight text-gradient" style={{ fontSize: size * 0.5 }}>
          {' '}
          PAY
        </span>
      </div>
    </div>
  );
}
