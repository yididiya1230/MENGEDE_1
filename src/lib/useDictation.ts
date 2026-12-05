import { useCallback, useEffect, useRef, useState } from "react";
import type { Lang } from "../strings";

/* ------------------------------------------------------------------ */
/*  Browser dictation (Web Speech API)                                 */
/*  Free and local to the browser; no audio is uploaded to the AI.     */
/* ------------------------------------------------------------------ */

const BCP47: Record<Lang, string> = {
  en: "en-US",
  am: "am-ET",
  om: "om-ET",
  ti: "ti-ET",
};

interface RecognitionAlternative {
  transcript: string;
}

interface RecognitionResult {
  isFinal: boolean;
  length: number;
  [index: number]: RecognitionAlternative;
}

interface RecognitionEvent {
  resultIndex: number;
  results: { length: number; [index: number]: RecognitionResult };
}

interface RecognitionError {
  error: string;
}

interface RecognitionLike {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  abort: () => void;
  onresult: ((event: RecognitionEvent) => void) | null;
  onerror: ((event: RecognitionError) => void) | null;
  onend: (() => void) | null;
}

type RecognitionConstructor = new () => RecognitionLike;

function getConstructor(): RecognitionConstructor | null {
  if (typeof window === "undefined") return null;
  const scope = window as unknown as {
    SpeechRecognition?: RecognitionConstructor;
    webkitSpeechRecognition?: RecognitionConstructor;
  };
  return scope.SpeechRecognition ?? scope.webkitSpeechRecognition ?? null;
}

export function useDictation(
  lang: Lang,
  onText: (text: string) => void,
  onError?: (message: string) => void,
) {
  const [supported] = useState(() => Boolean(getConstructor()));
  const [listening, setListening] = useState(false);
  const recognitionRef = useRef<RecognitionLike | null>(null);
  const finalRef = useRef("");
  const onTextRef = useRef(onText);
  const onErrorRef = useRef(onError);
  const langRef = useRef(lang);

  useEffect(() => {
    onTextRef.current = onText;
  }, [onText]);

  useEffect(() => {
    onErrorRef.current = onError;
  }, [onError]);

  useEffect(() => {
    langRef.current = lang;
  }, [lang]);

  const stop = useCallback(() => {
    const recognition = recognitionRef.current;
    if (recognition) {
      try {
        recognition.stop();
      } catch {
        /* already stopped */
      }
    }
    recognitionRef.current = null;
    setListening(false);
  }, []);

  const start = useCallback(() => {
    const Constructor = getConstructor();
    if (!Constructor) {
      onErrorRef.current?.("Voice typing is not available in this browser.");
      return;
    }

    stop();
    finalRef.current = "";

    const recognition = new Constructor();
    recognition.lang = BCP47[langRef.current];
    recognition.continuous = false;
    recognition.interimResults = true;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      let interim = "";
      for (let index = event.resultIndex; index < event.results.length; index += 1) {
        const result = event.results[index];
        const transcript = result[0]?.transcript ?? "";
        if (result.isFinal) {
          finalRef.current += transcript;
        } else {
          interim += transcript;
        }
      }
      const combined = `${finalRef.current} ${interim}`.replace(/\s+/g, " ").trim();
      onTextRef.current(combined);
    };

    recognition.onerror = (event) => {
      const message =
        event.error === "not-allowed" || event.error === "service-not-allowed"
          ? "Microphone permission was denied. You can type your question instead."
          : event.error === "no-speech"
            ? "No speech was heard. Please try again or type your question."
            : "Voice typing stopped. You can type your question instead.";
      onErrorRef.current?.(message);
      setListening(false);
      recognitionRef.current = null;
    };

    recognition.onend = () => {
      setListening(false);
      recognitionRef.current = null;
    };

    recognitionRef.current = recognition;
    setListening(true);
    try {
      recognition.start();
    } catch {
      setListening(false);
      recognitionRef.current = null;
      onErrorRef.current?.("Voice typing could not start. You can type your question instead.");
    }
  }, [stop]);

  useEffect(() => {
    return () => {
      const recognition = recognitionRef.current;
      if (recognition) {
        try {
          recognition.abort();
        } catch {
          /* nothing to clean up */
        }
      }
    };
  }, []);

  return { supported, listening, start, stop };
}
