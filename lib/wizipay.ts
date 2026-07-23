/**
 * WIZI PAY — WIZI's own in-house payment engine (no external API).
 * Framework-agnostic: card validation, brand detection, fee math, and the
 * charge lifecycle live here so the checkout UI only talks to this small API.
 * The charge is simulated end-to-end so the flow works fully client-side.
 */

export type PlanId = 'pro-monthly' | 'pro-yearly' | 'fleet';

export interface Plan {
  id: PlanId;
  name: string;
  blurb: string;
  amount: number; // minor units (cents)
  currency: 'USD';
  interval: 'month' | 'year' | 'custom';
  features: string[];
  badge?: string;
}

export const PLANS: Record<PlanId, Plan> = {
  'pro-monthly': {
    id: 'pro-monthly',
    name: 'WIZI Pro — Monthly',
    blurb: 'The full AI co-pilot, billed monthly.',
    amount: 499,
    currency: 'USD',
    interval: 'month',
    features: ['AI co-pilot (unlimited)', 'Predictive traffic', 'Worldwide offline', 'Ad-free'],
  },
  'pro-yearly': {
    id: 'pro-yearly',
    name: 'WIZI Pro — Yearly',
    blurb: 'Two months free vs. monthly.',
    amount: 4990,
    currency: 'USD',
    interval: 'year',
    features: ['Everything in Pro', '2 months free', 'Priority routing', 'Early features'],
    badge: 'Best value',
  },
  fleet: {
    id: 'fleet',
    name: 'WIZI Fleet',
    blurb: 'Per-vehicle fleet plan.',
    amount: 1900,
    currency: 'USD',
    interval: 'month',
    features: ['Fleet dashboard', 'Group driving', 'API access', 'Custom branding'],
  },
};

export type CardBrand = 'visa' | 'mastercard' | 'amex' | 'discover' | 'unknown';

export interface CardInput {
  number: string;
  name: string;
  expiry: string;
  cvc: string;
}

export interface ChargeBreakdown {
  subtotal: number;
  tax: number;
  processingFee: number;
  total: number;
  currency: 'USD';
}

export interface PaymentResult {
  ok: boolean;
  transactionId: string;
  brand: CardBrand;
  last4: string;
  breakdown: ChargeBreakdown;
  authorizedAt: string;
}

export interface PaymentError {
  ok: false;
  code: 'declined' | 'invalid_card' | 'network' | 'expired';
  message: string;
}

export function formatAmount(minor: number, currency: 'USD' = 'USD'): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency }).format(minor / 100);
}

export function formatCardNumber(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 19);
  const brand = detectBrand(digits);
  if (brand === 'amex') {
    return digits.replace(/^(\d{0,4})(\d{0,6})(\d{0,5}).*/, (_, a, b, c) =>
      [a, b, c].filter(Boolean).join(' ')
    );
  }
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim();
}

export function formatExpiry(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export function detectBrand(number: string): CardBrand {
  const n = number.replace(/\D/g, '');
  if (/^4/.test(n)) return 'visa';
  if (/^(5[1-5]|2[2-7])/.test(n)) return 'mastercard';
  if (/^3[47]/.test(n)) return 'amex';
  if (/^6(011|5)/.test(n)) return 'discover';
  return 'unknown';
}

export function luhnValid(number: string): boolean {
  const n = number.replace(/\D/g, '');
  if (n.length < 12) return false;
  let sum = 0;
  let alt = false;
  for (let i = n.length - 1; i >= 0; i--) {
    let d = parseInt(n[i], 10);
    if (alt) {
      d *= 2;
      if (d > 9) d -= 9;
    }
    sum += d;
    alt = !alt;
  }
  return sum % 10 === 0;
}

export function expiryValid(expiry: string): boolean {
  const m = expiry.match(/^(\d{2})\/(\d{2})$/);
  if (!m) return false;
  const month = parseInt(m[1], 10);
  const year = 2000 + parseInt(m[2], 10);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const end = new Date(year, month, 0, 23, 59, 59);
  return end >= now;
}

export function cvcValid(cvc: string, brand: CardBrand): boolean {
  const n = cvc.replace(/\D/g, '');
  return brand === 'amex' ? n.length === 4 : n.length === 3;
}

export interface FieldErrors {
  number?: string;
  name?: string;
  expiry?: string;
  cvc?: string;
}

export function validateCard(card: CardInput): FieldErrors {
  const errors: FieldErrors = {};
  const brand = detectBrand(card.number);
  if (!luhnValid(card.number)) errors.number = 'Enter a valid card number';
  if (card.name.trim().length < 2) errors.name = 'Name on card is required';
  if (!expiryValid(card.expiry)) errors.expiry = 'Invalid or past expiry';
  if (!cvcValid(card.cvc, brand)) errors.cvc = brand === 'amex' ? '4-digit CVC' : '3-digit CVC';
  return errors;
}

const TAX_RATE = 0.0;
const FEE_RATE = 0.0;

export function computeBreakdown(plan: Plan): ChargeBreakdown {
  const subtotal = plan.amount;
  const tax = Math.round(subtotal * TAX_RATE);
  const processingFee = Math.round(subtotal * FEE_RATE);
  return { subtotal, tax, processingFee, total: subtotal + tax + processingFee, currency: plan.currency };
}

function makeTxnId(): string {
  const bytes =
    typeof crypto !== 'undefined' && 'getRandomValues' in crypto
      ? Array.from(crypto.getRandomValues(new Uint8Array(12)))
      : Array.from({ length: 12 }, (_, i) => (Date.now() >> i) & 0xff);
  return 'wzp_' + bytes.map((b) => b.toString(16).padStart(2, '0')).join('');
}

export async function processPayment(plan: Plan, card: CardInput): Promise<PaymentResult> {
  const errors = validateCard(card);
  if (Object.keys(errors).length > 0) {
    throw { ok: false, code: 'invalid_card', message: 'Card details are invalid' } as PaymentError;
  }

  const digits = card.number.replace(/\D/g, '');
  const last4 = digits.slice(-4);
  const brand = detectBrand(digits);

  await new Promise((r) => setTimeout(r, 1600));

  if (last4 === '0000') {
    throw { ok: false, code: 'declined', message: 'Your bank declined this card.' } as PaymentError;
  }
  if (last4 === '0119') {
    throw { ok: false, code: 'network', message: 'Network hiccup reaching WIZI PAY. Please retry.' } as PaymentError;
  }

  return {
    ok: true,
    transactionId: makeTxnId(),
    brand,
    last4,
    breakdown: computeBreakdown(plan),
    authorizedAt: new Date().toISOString(),
  };
}

export const DEMO_CARD: CardInput = {
  number: '4242 4242 4242 4242',
  name: 'ALEX DRIVER',
  expiry: '12/29',
  cvc: '123',
};
