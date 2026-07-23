'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, Check, CreditCard, Lock, Loader2, ShieldCheck, Sparkles, TriangleAlert } from 'lucide-react';
import { WiziPayLogo } from './WiziPayLogo';
import { GlassCard } from './GlassCard';
import {
  CardInput,
  DEMO_CARD,
  FieldErrors,
  PaymentError,
  PaymentResult,
  PLANS,
  PlanId,
  computeBreakdown,
  detectBrand,
  formatAmount,
  formatCardNumber,
  formatExpiry,
  processPayment,
  validateCard,
} from '@/lib/wizipay';

const BRAND_LABEL: Record<string, string> = {
  visa: 'VISA',
  mastercard: 'Mastercard',
  amex: 'Amex',
  discover: 'Discover',
  unknown: '',
};

export function WiziPayCheckout() {
  const params = useSearchParams();
  const planId = (params.get('plan') as PlanId) || 'pro-monthly';
  const plan = PLANS[planId] ?? PLANS['pro-monthly'];
  const breakdown = useMemo(() => computeBreakdown(plan), [plan]);

  const [card, setCard] = useState<CardInput>({ number: '', name: '', expiry: '', cvc: '' });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<'idle' | 'processing' | 'success' | 'error'>('idle');
  const [result, setResult] = useState<PaymentResult | null>(null);
  const [failure, setFailure] = useState<PaymentError | null>(null);

  const brand = detectBrand(card.number);

  const update = (key: keyof CardInput, value: string) => {
    let v = value;
    if (key === 'number') v = formatCardNumber(value);
    if (key === 'expiry') v = formatExpiry(value);
    if (key === 'cvc') v = value.replace(/\D/g, '').slice(0, brand === 'amex' ? 4 : 3);
    if (key === 'name') v = value.replace(/[^a-zA-Z\s'-]/g, '').toUpperCase();
    setCard((c) => ({ ...c, [key]: v }));
  };

  const submit = async () => {
    const errs = validateCard(card);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus('processing');
    setFailure(null);
    try {
      const res = await processPayment(plan, card);
      setResult(res);
      setStatus('success');
    } catch (e) {
      setFailure(e as PaymentError);
      setStatus('error');
    }
  };

  if (status === 'success' && result) {
    return <SuccessView result={result} planName={plan.name} />;
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <Link href="/#pricing" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white transition-colors">
        <ArrowLeft size={16} /> Back to pricing
      </Link>

      <div className="mt-6 grid grid-cols-1 lg:grid-cols-[1fr_1.1fr] gap-6">
        <div>
          <GlassCard strong className="p-6 md:p-7">
            <WiziPayLogo size={28} />
            <div className="mt-6 text-xs uppercase tracking-[0.2em] text-white/50">You&apos;re subscribing to</div>
            <div className="mt-1 flex items-center gap-2">
              <h1 className="font-display text-2xl font-bold">{plan.name}</h1>
              {plan.badge ? (
                <span className="rounded-full bg-neon/20 text-neon px-2 py-0.5 text-[10px] font-bold uppercase">
                  {plan.badge}
                </span>
              ) : null}
            </div>
            <p className="mt-1 text-sm text-white/60">{plan.blurb}</p>

            <ul className="mt-5 space-y-2.5">
              {plan.features.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-white/80">
                  <span className="grid h-5 w-5 place-items-center rounded-full bg-neon/15 shrink-0">
                    <Check size={12} className="text-neon" />
                  </span>
                  {f}
                </li>
              ))}
            </ul>

            <div className="mt-6 border-t border-white/10 pt-5 space-y-2 text-sm">
              <Row label="Subtotal" value={formatAmount(breakdown.subtotal)} />
              <Row label="Tax" value={breakdown.tax === 0 ? 'Included' : formatAmount(breakdown.tax)} />
              <Row label="WIZI PAY fee" value={breakdown.processingFee === 0 ? 'Free' : formatAmount(breakdown.processingFee)} accent />
              <div className="flex items-center justify-between pt-3 border-t border-white/10">
                <span className="font-semibold">Total due today</span>
                <span className="font-display text-2xl font-bold">
                  {formatAmount(breakdown.total)}
                  <span className="text-sm text-white/50 font-sans font-normal"> / {plan.interval}</span>
                </span>
              </div>
            </div>
          </GlassCard>

          <div className="mt-4 flex items-center justify-center gap-2 text-xs text-white/45">
            <ShieldCheck size={14} className="text-success" />
            Secured by WIZI PAY · 256-bit encryption · PCI-DSS
          </div>
        </div>

        <GlassCard className="p-6 md:p-7">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-bold flex items-center gap-2">
              <CreditCard size={18} className="text-neon" /> Payment details
            </h2>
            <button
              type="button"
              onClick={() => {
                setCard(DEMO_CARD);
                setErrors({});
              }}
              className="text-xs rounded-full border border-white/15 px-3 py-1 text-white/70 hover:text-white hover:border-white/30 transition-colors"
            >
              Use demo card
            </button>
          </div>

          <Field label="Card number" error={errors.number} className="mt-5">
            <div className="relative">
              <input
                inputMode="numeric"
                autoComplete="cc-number"
                placeholder="1234 1234 1234 1234"
                value={card.number}
                onChange={(e) => update('number', e.target.value)}
                className={inputCls(!!errors.number)}
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-2">
                {brand !== 'unknown' ? (
                  <span className="text-[11px] font-bold text-white/70 tracking-wide">{BRAND_LABEL[brand]}</span>
                ) : (
                  <CreditCard size={18} className="text-white/30" />
                )}
              </div>
            </div>
          </Field>

          <Field label="Name on card" error={errors.name} className="mt-4">
            <input
              autoComplete="cc-name"
              placeholder="ALEX DRIVER"
              value={card.name}
              onChange={(e) => update('name', e.target.value)}
              className={inputCls(!!errors.name)}
            />
          </Field>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <Field label="Expiry" error={errors.expiry}>
              <input
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={card.expiry}
                onChange={(e) => update('expiry', e.target.value)}
                className={inputCls(!!errors.expiry)}
              />
            </Field>
            <Field label="CVC" error={errors.cvc}>
              <div className="relative">
                <input
                  inputMode="numeric"
                  autoComplete="cc-csc"
                  placeholder={brand === 'amex' ? '1234' : '123'}
                  value={card.cvc}
                  onChange={(e) => update('cvc', e.target.value)}
                  className={inputCls(!!errors.cvc)}
                />
                <Lock size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
              </div>
            </Field>
          </div>

          <AnimatePresence>
            {status === 'error' && failure ? (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 flex items-start gap-2 rounded-xl border border-danger/40 bg-danger/10 px-3 py-2.5 text-sm text-danger"
              >
                <TriangleAlert size={16} className="mt-0.5 shrink-0" />
                <span>{failure.message}</span>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <button
            type="button"
            onClick={submit}
            disabled={status === 'processing'}
            className="mt-6 w-full h-14 rounded-full font-semibold text-bg-900 bg-gradient-to-br from-neon-soft via-neon to-neon-deep shadow-glow hover:shadow-[0_0_50px_rgba(0,224,255,0.6)] active:scale-[0.98] transition-all disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-2"
          >
            {status === 'processing' ? (
              <>
                <Loader2 size={18} className="animate-spin" />
                Processing with WIZI PAY…
              </>
            ) : (
              <>
                <Lock size={16} />
                Pay {formatAmount(breakdown.total)}
              </>
            )}
          </button>

          <p className="mt-3 text-center text-xs text-white/45">
            By paying you agree to WIZI&apos;s Terms. Cancel anytime from the app.
          </p>

          <div className="mt-5 flex items-center justify-center gap-1.5 text-[11px] text-white/40">
            <Sparkles size={12} className="text-neon" />
            Tip: card ending 0000 simulates a decline, 0119 a network error.
          </div>
        </GlassCard>
      </div>
    </div>
  );
}

function SuccessView({ result, planName }: { result: PaymentResult; planName: string }) {
  return (
    <div className="mx-auto max-w-xl px-4 py-16 md:py-24">
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <GlassCard strong glow className="p-8 md:p-10 text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
            className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-success/15 border border-success/40 shadow-[0_0_40px_rgba(30,224,166,0.4)]"
          >
            <Check size={40} className="text-success" />
          </motion.div>

          <h1 className="mt-6 font-display text-3xl font-bold">Payment confirmed</h1>
          <p className="mt-2 text-white/65">Welcome to {planName}. WIZI PAY has authorized your subscription.</p>

          <div className="mt-7 text-left rounded-2xl bg-black/30 border border-white/10 p-5 space-y-2.5 text-sm">
            <Row label="Amount" value={formatAmount(result.breakdown.total)} />
            <Row label="Card" value={`${result.brand.toUpperCase()} •••• ${result.last4}`} />
            <Row label="Transaction" value={<span className="font-mono text-xs">{result.transactionId}</span>} />
            <Row
              label="Date"
              value={new Date(result.authorizedAt).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' })}
            />
          </div>

          <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center h-12 px-6 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 transition-colors font-semibold"
            >
              Back to home
            </Link>
            <Link
              href="/app"
              className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-gradient-to-br from-neon-soft to-neon text-bg-900 font-semibold"
            >
              <Sparkles size={16} /> Open WIZI app
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/45">
            <ShieldCheck size={14} className="text-success" />
            A receipt was sent to your email by WIZI PAY.
          </div>
        </GlassCard>
      </motion.div>
    </div>
  );
}

function Row({ label, value, accent }: { label: string; value: React.ReactNode; accent?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-white/55">{label}</span>
      <span className={accent ? 'text-success font-semibold' : 'text-white/90'}>{value}</span>
    </div>
  );
}

function Field({
  label,
  error,
  children,
  className,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={className}>
      <label className="block text-xs uppercase tracking-wider text-white/50 mb-1.5">{label}</label>
      {children}
      {error ? <div className="mt-1 text-xs text-danger">{error}</div> : null}
    </div>
  );
}

function inputCls(hasError: boolean) {
  return [
    'w-full h-12 rounded-xl bg-black/30 border px-4 text-white placeholder:text-white/30',
    'focus:outline-none focus:ring-2 focus:ring-neon/60 transition-all',
    hasError ? 'border-danger/60' : 'border-white/12',
  ].join(' ');
}
