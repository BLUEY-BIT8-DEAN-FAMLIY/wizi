import { cn } from '@/lib/cn';

interface Props {
  children: React.ReactNode;
  className?: string;
  glow?: boolean;
  strong?: boolean;
}

export function GlassCard({ children, className, glow, strong }: Props) {
  return (
    <div className={cn(strong ? 'glass-strong' : 'glass', 'rounded-2xl', glow && 'shadow-glow', className)}>
      {children}
    </div>
  );
}
