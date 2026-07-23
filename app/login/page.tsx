'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import { Logo } from '@/components/Logo';
import { GlassCard } from '@/components/GlassCard';
import { GoogleIcon } from '@/components/GoogleIcon';
import { getSupabase, isSupabaseConfigured, signInWithGoogle, toWiziUser } from '@/lib/supabase';

export default function LoginPage() {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);

  // If already signed in, bounce to the app.
  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user) router.replace('/app');
    });
  }, [router]);

  const handleGoogle = async () => {
    setBusy(true);
    setNote(null);
    const res = await signInWithGoogle();
    if (!res.ok) {
      setBusy(false);
      if (res.reason === 'not_configured') {
        setNote(
          'Supabase isn’t configured yet. Add NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to .env.local, then enable Google in Supabase → Authentication → Providers.'
        );
      } else {
        setNote(res.reason);
      }
    }
    // On success the browser redirects to Google, so nothing else to do here.
  };

  return (
    <section className="min-h-[100svh] grid place-items-center px-4 py-24">
      <div className="w-full max-w-md">
        <Link href="/" className="inline-flex items-center gap-2 text-sm text-white/60 hover:text-white mb-6">
          <ArrowLeft size={16} /> Back to home
        </Link>

        <GlassCard strong glow className="p-8">
          <div className="flex flex-col items-center text-center">
            <Logo size={44} showText={false} />
            <h1 className="mt-5 font-display text-3xl font-bold">Sign in to WIZI</h1>
            <p className="mt-2 text-white/60 text-sm">
              Sync your routes, favorites, and reports across every device.
            </p>
          </div>

          <button
            onClick={handleGoogle}
            disabled={busy}
            className="mt-8 w-full h-14 rounded-full bg-white text-[#1f1f1f] font-semibold flex items-center justify-center gap-3 hover:bg-white/90 active:scale-[0.98] transition-all disabled:opacity-70"
          >
            <GoogleIcon size={20} />
            {busy ? 'Opening Google…' : 'Continue with Google'}
          </button>

          {note ? (
            <div className="mt-4 rounded-xl border border-amber/40 bg-amber/10 px-3 py-2.5 text-xs text-amber">
              {note}
            </div>
          ) : null}

          <div className="mt-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-white/10" />
            <span className="text-xs text-white/40">or</span>
            <div className="h-px flex-1 bg-white/10" />
          </div>

          <Link
            href="/app"
            className="mt-6 w-full h-12 rounded-full border border-white/15 text-white font-semibold flex items-center justify-center hover:bg-white/5 transition-colors"
          >
            Continue as guest
          </Link>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-white/45">
            <ShieldCheck size={14} className="text-success" />
            {isSupabaseConfigured ? 'Secured by Supabase Auth' : 'Guest mode · no account needed'}
          </div>
        </GlassCard>

        <p className="mt-6 text-center text-xs text-white/40 px-6">
          By continuing you agree to WIZI&apos;s Terms of Service and Privacy Policy.
        </p>
      </div>
    </section>
  );
}
