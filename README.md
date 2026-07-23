# WIZI — Website

The marketing site + live web app for WIZI. Built with **Next.js 15 (App Router)**,
**TypeScript**, **Tailwind CSS**, **Framer Motion**, **MapLibre GL** (keyless maps),
and **Supabase** (Google sign-in).

## ▶️ Run it

```bash
cd "WIZI WEB"
npm install      # first time only
npm run dev
```

Open **http://localhost:3000** (or the port Next prints).

## 🧭 What's inside

| Route | What it is |
| --- | --- |
| `/` | Marketing landing page |
| `/app` | The **WIZI navigation app** in the browser — real map, search, routing, animated vehicle, turn-by-turn, voice, and live community reports |
| `/ai` | The **AI co-pilot** chat — bilingual (English + Hebrew), voice in/out |
| `/pay` | **WIZI PAY** — the in-house checkout (card validation, branded flow) |
| `/login` | **Google sign-in** via Supabase (+ guest mode) |

## 🗺️ The map needs NO API key

`/app` renders a **real, interactive MapLibre GL map** using free, keyless
**OpenStreetMap / CARTO dark** tiles. There is nothing to sign up for and no
token to paste. If tiles ever fail to load, it falls back to the built-in SVG
"Sim map" automatically. The whole navigation flow (search, routing, voice,
reports) works offline-of-any-account.

## 🔐 Google sign-in with Supabase

The app works in **guest mode** with no setup. To turn on real Google login:

1. Create a project at <https://supabase.com>.
2. Copy `.env.example` → `.env.local` and fill in:
   ```
   NEXT_PUBLIC_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY=YOUR-ANON-KEY
   ```
   (both live in Supabase → Settings → API)
3. In Supabase → **Authentication → Providers → Google**, toggle it on and paste
   your Google **Client ID** + **Client secret** (from the next section).
4. In Supabase → **Authentication → URL Configuration**, add
   `http://localhost:3000/app` (and your production URL) to **Redirect URLs**.
5. Restart `npm run dev`. The navbar now shows **Sign in**, and `/login` has
   **Continue with Google**.

### ⭐ Make Google say "WIZI" (not `xxxx.supabase.co`)

When you sign in, Google shows *"Sign in to continue to **{App name}**"*. That
name and logo come from the **Google Cloud OAuth consent screen**, not from
Supabase. To make it say **WIZI**:

1. Go to <https://console.cloud.google.com> → create a **new project** named
   **WIZI** (use a dedicated project so the branding is WIZI, not another app).
2. **APIs & Services → OAuth consent screen**:
   - **App name:** `WIZI`
   - **User support email:** yours
   - **App logo:** upload the WIZI logo (shows next to the name)
   - **Authorized domains:** add `supabase.co` (and `wizi.app` if you have it)
3. **APIs & Services → Credentials → Create Credentials → OAuth client ID →
   Web application:**
   - **Authorized JavaScript origins:** `http://localhost:3000`
   - **Authorized redirect URI:**
     `https://YOUR-PROJECT.supabase.co/auth/v1/callback`
   - Copy the **Client ID + secret** into Supabase (step 3 above).
4. Now the consent screen reads **"Sign in to continue to WIZI"** with your logo. ✅

> The small `YOUR-PROJECT.supabase.co` line under the app name is Supabase's
> auth host. To replace it with `auth.wizi.app`, enable Supabase's
> **Custom Domain** add-on (paid) and set the OAuth redirect URI to your custom
> domain. The **App name "WIZI" + logo above it is free** and is what users read
> first.

## 📁 Structure

```
WIZI WEB/
├── app/
│   ├── layout.tsx · page.tsx · globals.css
│   ├── app/page.tsx          # live navigation
│   ├── ai/page.tsx           # AI co-pilot
│   ├── pay/page.tsx          # WIZI PAY checkout
│   └── login/page.tsx        # Google sign-in
├── components/               # Navbar, Hero, LiveMap, WebMap, NavApp,
│                             # AssistantChat, WiziPayCheckout, AuthButton, …
├── lib/                      # navsim, assistant, wizipay, supabase, project,
│                             # useSpeech, cn
└── tailwind.config.ts
```

## 🏗️ Production build

```bash
npm run build
npm run start   # http://localhost:3000
```

Deploy to Vercel with zero config, or any Node host.

> Voice features (navigation prompts, AI voice in/out) work best in Chrome/Edge.
