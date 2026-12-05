import { useSyncExternalStore } from "react";

/* ------------------------------------------------------------------ */
/*  Local learning progress                                            */
/*  Stored only in this browser. Never sent to the AI or a server.     */
/* ------------------------------------------------------------------ */

export interface Progress {
  lessons: string[];
  quizBest: number | null;
  lastLesson: string | null;
  updatedAt: number;
}

const STORAGE_KEY = "mengede-progress-v1";
const CHANGE_EVENT = "mengede-progress-change";

const EMPTY: Progress = {
  lessons: [],
  quizBest: null,
  lastLesson: null,
  updatedAt: 0,
};

let cache: Progress | null = null;

function isProgress(value: unknown): value is Progress {
  if (!value || typeof value !== "object") return false;
  const record = value as Record<string, unknown>;
  return (
    Array.isArray(record.lessons) &&
    record.lessons.every((item) => typeof item === "string") &&
    (record.quizBest === null ||
      (typeof record.quizBest === "number" &&
        record.quizBest >= 0 &&
        record.quizBest <= 10)) &&
    (record.lastLesson === null || typeof record.lastLesson === "string") &&
    typeof record.updatedAt === "number"
  );
}

export function readProgress(): Progress {
  if (cache) return cache;
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      cache = EMPTY;
      return cache;
    }
    const parsed: unknown = JSON.parse(raw);
    cache = isProgress(parsed) ? parsed : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
}

function writeProgress(next: Progress) {
  cache = next;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage can be blocked; the current session still works */
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") return () => undefined;

  const onLocal = () => callback();
  const onStorage = (event: StorageEvent) => {
    if (event.key === STORAGE_KEY) {
      cache = null;
      callback();
    }
  };

  window.addEventListener(CHANGE_EVENT, onLocal);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CHANGE_EVENT, onLocal);
    window.removeEventListener("storage", onStorage);
  };
}

export function markLessonRead(lessonId: string) {
  const current = readProgress();
  const alreadyRead = current.lessons.includes(lessonId);
  writeProgress({
    ...current,
    lessons: alreadyRead ? current.lessons : [...current.lessons, lessonId],
    lastLesson: lessonId,
    updatedAt: Date.now(),
  });
}

export function setLastLesson(lessonId: string) {
  const current = readProgress();
  if (current.lastLesson === lessonId) return;
  writeProgress({
    ...current,
    lastLesson: lessonId,
    updatedAt: Date.now(),
  });
}

export function recordQuizScore(score: number) {
  const current = readProgress();
  const safeScore = Math.max(0, Math.min(10, Math.round(score)));
  const best =
    current.quizBest === null ? safeScore : Math.max(current.quizBest, safeScore);
  writeProgress({
    ...current,
    quizBest: best,
    updatedAt: Date.now(),
  });
}

export function clearProgress() {
  writeProgress({ ...EMPTY });
}

export function useProgress(): Progress {
  return useSyncExternalStore(subscribe, readProgress, () => EMPTY);
}
