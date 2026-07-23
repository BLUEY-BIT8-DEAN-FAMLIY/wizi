'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, Mic, Navigation2, Send, Sparkles, Volume2, VolumeX } from 'lucide-react';
import {
  AssistantReply,
  STARTER_SUGGESTIONS_EN,
  STARTER_SUGGESTIONS_HE,
  respond,
} from '@/lib/assistant';
import { useSpeechRecognition, useTextToSpeech } from '@/lib/useSpeech';

interface Msg {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  action?: AssistantReply['action'];
}

let idSeq = 0;
const nextId = () => `m${idSeq++}`;

export function AssistantChat() {
  const [messages, setMessages] = useState<Msg[]>([
    {
      id: nextId(),
      role: 'assistant',
      text: "Hi, I'm WIZI — your AI driving co-pilot. Ask me to navigate, find a stop, or dodge traffic. I understand English and Hebrew. 🚗",
    },
  ]);
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>(STARTER_SUGGESTIONS_EN);

  const tts = useTextToSpeech();
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, thinking]);

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text) return;
      const userMsg: Msg = { id: nextId(), role: 'user', text };
      setMessages((m) => [...m, userMsg]);
      setInput('');
      setThinking(true);

      const isHe = /[֐-׿]/.test(text);
      setSuggestions(isHe ? STARTER_SUGGESTIONS_HE : STARTER_SUGGESTIONS_EN);

      const delay = 420 + Math.min(text.length * 12, 700);
      window.setTimeout(() => {
        const r = respond(text);
        setMessages((m) => [...m, { id: nextId(), role: 'assistant', text: r.text, action: r.action }]);
        if (r.suggestions?.length) setSuggestions(r.suggestions);
        tts.speak(r.text);
        setThinking(false);
      }, delay);
    },
    [tts]
  );

  const onVoice = useCallback((t: string) => send(t), [send]);
  const rec = useSpeechRecognition(onVoice);

  return (
    <div className="mx-auto flex h-[100svh] max-w-2xl flex-col px-3">
      <div className="flex items-center gap-3 py-3 pt-20">
        <Link href="/" className="grid h-10 w-10 place-items-center rounded-full glass text-white/80 hover:text-white" aria-label="Home">
          <ArrowLeft size={18} />
        </Link>
        <div className="flex items-center gap-2.5 flex-1">
          <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-violet">
            <Sparkles size={18} className="text-bg-900" />
          </div>
          <div>
            <div className="text-[10px] uppercase tracking-wider text-white/50">WIZI · AI co-pilot</div>
            <div className="flex items-center gap-2 font-semibold">
              <span className="h-2 w-2 rounded-full bg-success animate-pulseGlow" />
              {thinking ? 'Thinking…' : 'Online'}
            </div>
          </div>
        </div>
        <button onClick={() => tts.setEnabled(!tts.enabled)} className={`grid h-10 w-10 place-items-center rounded-full glass ${tts.enabled ? 'text-neon' : 'text-white/60'}`} title="Toggle voice">
          {tts.enabled ? <Volume2 size={18} /> : <VolumeX size={18} />}
        </button>
        <Link href="/app" className="grid h-10 w-10 place-items-center rounded-full glass text-neon" title="Open navigation">
          <Navigation2 size={18} />
        </Link>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto py-4 space-y-3">
        {messages.map((m) => (
          <Bubble key={m.id} msg={m} />
        ))}
        {thinking ? <Typing /> : null}
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {suggestions.map((s) => (
          <button key={s} onClick={() => send(s)} className="shrink-0 rounded-full glass px-3.5 h-9 text-sm text-white/85 hover:border-white/25">
            {s}
          </button>
        ))}
      </div>

      <div className="flex items-center gap-2 pb-5 pt-1">
        <div className="flex-1 flex items-center gap-2 rounded-full glass-strong px-4 min-h-[52px] py-1.5">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && send(input)}
            placeholder="Ask anything — or tap the mic"
            className="flex-1 bg-transparent py-2 text-white placeholder:text-white/35 focus:outline-none"
            dir="auto"
          />
          <button
            onClick={() => (rec.listening ? rec.stop() : rec.start())}
            className={`grid h-9 w-9 place-items-center rounded-full ${rec.listening ? 'bg-danger text-white animate-pulse' : 'bg-white/10 text-white/80'}`}
            title={rec.supported ? 'Voice input' : 'Voice not supported here'}
          >
            <Mic size={16} />
          </button>
        </div>
        <button onClick={() => send(input)} className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-neon text-bg-900 shadow-glow">
          <Send size={18} />
        </button>
      </div>
    </div>
  );
}

function Bubble({ msg }: { msg: Msg }) {
  const isUser = msg.role === 'user';
  return (
    <div className={`flex items-end gap-2 ${isUser ? 'justify-end' : 'justify-start'}`}>
      {!isUser ? (
        <div className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-violet">
          <Sparkles size={13} className="text-bg-900" />
        </div>
      ) : null}
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-2.5 ${isUser ? 'bg-gradient-to-br from-neon-soft to-neon text-bg-900 font-medium' : 'glass text-white'}`}
        dir="auto"
      >
        {msg.text}
        {msg.action && msg.action.type === 'navigate' ? (
          <Link href="/app" className="mt-2 flex items-center gap-1.5 text-xs font-semibold text-bg-900/80 underline">
            <Navigation2 size={12} /> Open in navigation
          </Link>
        ) : null}
      </div>
    </div>
  );
}

function Typing() {
  return (
    <div className="flex items-end gap-2">
      <div className="grid h-7 w-7 place-items-center rounded-full bg-gradient-to-br from-neon-soft to-violet">
        <Sparkles size={13} className="text-bg-900" />
      </div>
      <div className="glass rounded-2xl px-4 py-3 flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span key={i} className="h-2 w-2 rounded-full bg-neon animate-pulseGlow" style={{ animationDelay: `${i * 0.18}s` }} />
        ))}
      </div>
    </div>
  );
}
