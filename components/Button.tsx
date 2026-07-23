import Link from 'next/link';
import { cn } from '@/lib/cn';

type Variant = 'primary' | 'ghost' | 'outline';
type Size = 'md' | 'lg';

interface Props {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: React.ReactNode;
  className?: string;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  type?: 'button' | 'submit';
  onClick?: () => void;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-gradient-to-br from-neon-soft via-neon to-neon-deep text-bg-900 shadow-glow hover:shadow-[0_0_50px_rgba(0,224,255,0.6)]',
  ghost: 'bg-white/5 text-white border border-white/10 hover:bg-white/10',
  outline: 'bg-transparent text-white border border-neon/40 hover:bg-neon/10 hover:border-neon/80',
};

const sizes: Record<Size, string> = {
  md: 'h-11 px-5 text-sm rounded-full',
  lg: 'h-14 px-7 text-base rounded-full',
};

export function Button({
  variant = 'primary',
  size = 'md',
  href,
  children,
  className,
  icon,
  iconRight,
  type = 'button',
  onClick,
}: Props) {
  const classes = cn(
    'inline-flex items-center justify-center gap-2 font-semibold tracking-tight transition-all',
    'active:scale-[0.97] focus:outline-none focus-visible:ring-2 focus-visible:ring-neon focus-visible:ring-offset-2 focus-visible:ring-offset-bg-900',
    variants[variant],
    sizes[size],
    className
  );

  const content = (
    <>
      {icon}
      <span>{children}</span>
      {iconRight}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }
  return (
    <button type={type} onClick={onClick} className={classes}>
      {content}
    </button>
  );
}
