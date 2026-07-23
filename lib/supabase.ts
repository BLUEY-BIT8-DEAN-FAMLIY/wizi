import { createClient, SupabaseClient } from '@supabase/supabase-js';

/**
 * WIZI web auth — Supabase Google sign-in.
 * ------------------------------------------------------------------
 * The client is created lazily from public env vars. If they're missing the
 * app still runs fully (guest mode) — the sign-in button just points the user
 * to setup. No secrets ship in the bundle beyond the anon key, which is safe
 * to expose by design.
 *
 * To brand Google's consent screen as "WIZI" (instead of xxxx.supabase.co):
 *   see README → "Make Google say WIZI".
 */

const url = process.env.NEXT_PUBLIC_SUPABASE_URL ?? '';
const anon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '';

export const isSupabaseConfigured = url.startsWith('http') && anon.length > 20;

let _client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  if (!isSupabaseConfigured) return null;
  if (!_client) {
    _client = createClient(url, anon, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
        flowType: 'pkce',
      },
    });
  }
  return _client;
}

export type SignInResult = { ok: true } | { ok: false; reason: 'not_configured' | string };

/** Kick off Google OAuth. Redirects the browser to Google, then back to /app. */
export async function signInWithGoogle(): Promise<SignInResult> {
  const supabase = getSupabase();
  if (!supabase) return { ok: false, reason: 'not_configured' };

  // Include the base path (e.g. /wizi on GitHub Pages) so OAuth returns to the
  // right page on any host.
  const base = process.env.NEXT_PUBLIC_BASE_PATH ?? '';
  const redirectTo =
    typeof window !== 'undefined' ? `${window.location.origin}${base}/app` : undefined;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo,
      queryParams: { prompt: 'select_account' },
    },
  });
  if (error) return { ok: false, reason: error.message };
  return { ok: true };
}

export async function signOut(): Promise<void> {
  await getSupabase()?.auth.signOut();
}

export interface WiziUser {
  id: string;
  email: string | null;
  name: string;
  avatarUrl: string | null;
}

/** Normalize a Supabase user into the shape our UI needs. */
export function toWiziUser(u: {
  id: string;
  email?: string | null;
  user_metadata?: Record<string, unknown>;
}): WiziUser {
  const meta = u.user_metadata ?? {};
  const name =
    (meta.full_name as string) ||
    (meta.name as string) ||
    (u.email ? u.email.split('@')[0] : 'Driver');
  return {
    id: u.id,
    email: u.email ?? null,
    name,
    avatarUrl: (meta.avatar_url as string) || (meta.picture as string) || null,
  };
}
