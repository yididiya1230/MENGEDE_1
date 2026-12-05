import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "../strings";

/* ------------------------------------------------------------------ */
/*  Browser speech out                                                 */
/*  Free, built-in, and independent of the AI provider. Works offline  */
/*  when the device has a matching voice installed.                    */
/* ------------------------------------------------------------------ */

export interface SpeakOptions {
  rate?: number;
  pitch?: number;
}

const BCP47: Record<Lang, string> = {
  en: "en-US",
  am: "am-ET",
  om: "om-ET",
  ti: "ti-ET",
};

/** Split long replies so every browser can speak them without stalling. */
function splitForSpeech(text: string): string[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [];
  if (clean.length <= 220) return [clean];

  const sentences = clean.match(/[^.!?።፧?]+[.!?።፧?]?/g) ?? [clean];
  const chunks: string[] = [];
  let current = "";

  for (const sentence of sentences) {
    if ((current + sentence).length > 220 && current.trim()) {
      chunks.push(current.trim());
      current = sentence;
    } else {
      current += sentence;
    }
  }
  if (current.trim()) chunks.push(current.trim());
  return chunks;
}

function pickVoice(voices: SpeechSynthesisVoice[], lang: Lang): SpeechSynthesisVoice | null {
  const target = BCP47[lang].toLowerCase();
  const prefix = target.split("-")[0];

  return (
    voices.find((voice) => voice.lang.toLowerCase() === target) ??
    voices.find((voice) => voice.lang.toLowerCase().startsWith(`${prefix}-`)) ??
    voices.find((voice) => voice.lang.toLowerCase() === prefix) ??
    null
  );
}

export function useSpeech() {
  const supported =
    typeof window !== "undefined" && "speechSynthesis" in window;
  const [playing, setPlaying] = useState(false);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const cancelledRef = useRef(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (!supported) return;

    const synth = window.speechSynthesis;
    const update = () => {
      if (mountedRef.current) setVoices(synth.getVoices());
    };
    update();
    synth.addEventListener?.("voiceschanged", update);
    return () => {
      mountedRef.current = false;
      synth.removeEventListener?.("voiceschanged", update);
      synth.cancel();
    };
  }, [supported]);

  const stop = useCallback(() => {
    cancelledRef.current = true;
    utteranceRef.current = null;
    if (supported) window.speechSynthesis.cancel();
    setPlaying(false);
  }, [supported]);

  const speak = useCallback(
    (text: string, lang: Lang, options: SpeakOptions = {}): boolean => {
      if (!supported) return false;
      const chunks = splitForSpeech(text);
      if (chunks.length === 0) return false;

      const synth = window.speechSynthesis;
      stop();
      cancelledRef.current = false;
      setPlaying(true);

      const available = voices.length ? voices : synth.getVoices();
      const voice = pickVoice(available, lang);
      const rate = Math.min(1.6, Math.max(0.6, options.rate ?? 1));
      const pitch = Math.min(1.6, Math.max(0.6, options.pitch ?? 1));
      let index = 0;

      const next = () => {
        if (cancelledRef.current || index >= chunks.length) {
          if (!cancelledRef.current && mountedRef.current) setPlaying(false);
          return;
        }

        const utterance = new SpeechSynthesisUtterance(chunks[index]);
        index += 1;
        utterance.lang = BCP47[lang];
        utterance.rate = rate;
        utterance.pitch = pitch;
        if (voice) utterance.voice = voice;
        utterance.onend = next;
        utterance.onerror = next;
        utteranceRef.current = utterance;
        synth.speak(utterance);
      };

      next();
      return true;
    },
    [stop, supported, voices],
  );

  return { supported, playing, voices, speak, stop };
}
