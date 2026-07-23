'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { LogOut } from 'lucide-react';
import { getSupabase, isSupabaseConfigured, signOut, toWiziUser, WiziUser } from '@/lib/supabase';
import { GoogleIcon } from './GoogleIcon';

/**
 * Compact auth control for the navbar. Shows a Google "Sign in" chip when
 * logged out and an avatar + dropdown when logged in. If Supabase isn't
 * configured it still links to /login (which explains setup).
 */
export function AuthButton() {
  const [user, setUser] = useState<WiziUser | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) return;

    supabase.auth.getUser().then(({ data }) => {
      if (data.user) setUser(toWiziUser(data.user));
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ? toWiziUser(session.user) : null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setMenuOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  if (!user) {
    return (
      <Link
        href="/login"
        className="inline-flex items-center gap-2 h-11 px-4 rounded-full bg-white text-[#1f1f1f] font-semibold text-sm hover:bg-white/90 transition-colors"
      >
        <GoogleIcon size={16} />
        Sign in
      </Link>
    );
  }

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setMenuOpen((v) => !v)}
        className="flex items-center gap-2 h-11 pl-1.5 pr-3 rounded-full glass hover:border-white/25"
      >
        <Avatar user={user} />
        <span className="text-sm max-w-[120px] truncate">{user.name}</span>
      </button>

      {menuOpen ? (
        <div className="absolute right-0 mt-2 w-56 rounded-2xl glass-strong p-2 shadow-card">
          <div className="px-3 py-2">
            <div className="text-sm font-semibold truncate">{user.name}</div>
            {user.email ? <div className="text-xs text-white/55 truncate">{user.email}</div> : null}
          </div>
          <div className="my-1 h-px bg-white/10" />
          <Link href="/app" className="block px-3 py-2 rounded-xl text-sm hover:bg-white/10">
            Open the app
          </Link>
          <button
            onClick={async () => {
              await signOut();
              setUser(null);
              setMenuOpen(false);
            }}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-sm text-danger hover:bg-white/10"
          >
            <LogOut size={15} /> Sign out
          </button>
          {!isSupabaseConfigured ? (
            <div className="px-3 pt-2 text-[10px] text-white/40">Demo mode · Supabase not configured</div>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}

function Avatar({ user }: { user: WiziUser }) {
  if (user.avatarUrl) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src={user.avatarUrl} alt={user.name} className="h-8 w-8 rounded-full object-cover" />;
  }
  return (
    <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-violet text-bg-900 text-sm font-bold">
      {user.name.charAt(0).toUpperCase()}
    </span>
  );
}
