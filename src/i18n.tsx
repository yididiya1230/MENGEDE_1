import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { STRINGS, type Lang, type Tri } from "./strings";

export type { Lang, Tri };

export const LANGS: { id: Lang; label: string; short: string }[] = [
  { id: "en", label: "English", short: "EN" },
  { id: "am", label: "አማርኛ", short: "አማ" },
  { id: "om", label: "Afaan Oromoo", short: "OM" },
  { id: "ti", label: "ትግርኛ", short: "ትግ" },
];

const STORAGE_KEY = "mengede-lang";

type LanguageContextValue = {
  lang: Lang;
  setLang: (next: Lang) => void;
  /** UI chrome translation with English fallback. */
  t: (key: string) => string;
  /** Pick a localized field from structured data, English fallback. */
  L: (field: Tri | undefined) => string;
};

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readStoredLang(): Lang {
  if (typeof window === "undefined") return "en";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "en" || stored === "am" || stored === "om" || stored === "ti") return stored;
  } catch {
    /* storage blocked — fall back to English */
  }
  return "en";
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readStoredLang);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* nothing saved; the session still works */
    }
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);

  const t = useCallback(
    (key: string) => {
      const entry = STRINGS[key];
      if (!entry) return key;
      const value = entry[lang];
      return value && value.trim().length > 0 ? value : entry.en;
    },
    [lang],
  );

  const L = useCallback(
    (field: Tri | undefined) => {
      if (!field) return "";
      const value = field[lang];
      return value && value.trim().length > 0 ? value : field.en;
    },
    [lang],
  );

  const value = useMemo(() => ({ lang, setLang, t, L }), [lang, setLang, t, L]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}