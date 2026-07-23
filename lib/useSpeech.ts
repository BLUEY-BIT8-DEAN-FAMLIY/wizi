'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

/**
 * Thin React wrappers over the browser Web Speech API (no external service).
 *  - useTextToSpeech: real spoken voice prompts (Chrome/Edge/Safari)
 *  - useSpeechRecognition: voice input (Chrome/Edge)
 * Both degrade gracefully when the API is missing.
 */

export function useTextToSpeech() {
  const [supported, setSupported] = useState(false);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    setSupported(typeof window !== 'undefined' && 'speechSynthesis' in window);
  }, []);

  const speak = useCallback(
    (text: string, lang = 'en-US') => {
      if (!enabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
      try {
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = /[֐-׿]/.test(text) ? 'he-IL' : lang;
        u.rate = 1;
        u.pitch = 1.05;
        window.speechSynthesis.speak(u);
      } catch {
        /* ignore */
      }
    },
    [enabled]
  );

  const stop = useCallback(() => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, []);

  return { supported, enabled, setEnabled, speak, stop };
}

type RecognitionLike = {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
};

export function useSpeechRecognition(onResult: (text: string) => void) {
  const [supported, setSupported] = useState(false);
  const [listening, setListening] = useState(false);
  const recRef = useRef<RecognitionLike | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const Ctor =
      (window as unknown as { SpeechRecognition?: new () => RecognitionLike }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => RecognitionLike })
        .webkitSpeechRecognition;
    if (!Ctor) {
      setSupported(false);
      return;
    }
    setSupported(true);
    const rec = new Ctor();
    rec.interimResults = false;
    rec.continuous = false;
    rec.lang = 'en-US';
    rec.onresult = (e) => {
      const text = e.results[0]?.[0]?.transcript ?? '';
      if (text) onResult(text);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec;
    return () => {
      try {
        rec.stop();
      } catch {
        /* ignore */
      }
    };
  }, [onResult]);

  const start = useCallback((lang = 'en-US') => {
    const rec = recRef.current;
    if (!rec) return;
    try {
      rec.lang = lang;
      rec.start();
      setListening(true);
    } catch {
      setListening(false);
    }
  }, []);

  const stop = useCallback(() => {
    try {
      recRef.current?.stop();
    } catch {
      /* ignore */
    }
    setListening(false);
  }, []);

  return { supported, listening, start, stop };
}
