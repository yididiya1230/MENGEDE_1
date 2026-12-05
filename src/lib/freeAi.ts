/* ------------------------------------------------------------------ */
/*  Free AI transport                                                  */
/*  Primary route: the same-origin Vite middleware in server.ts.        */
/*  Fallback route: a direct browser request to Pollinations'          */
/*  keyless, anonymous text tier. Both use the same safety prompts.    */
/* ------------------------------------------------------------------ */

import { toPlainText } from "./aiPrompts";

export const FREE_AI_NAME = "Pollinations";
export const FREE_AI_MODEL = "openai-fast";
const DIRECT_ENDPOINT = "https://text.pollinations.ai/openai?referrer=mengede";
const DEFAULT_TIMEOUT_MS = 30_000;

export type AiFailureKind = "timeout" | "rate-limit" | "unavailable" | "bad-response";

export class AiError extends Error {
  readonly kind: AiFailureKind;
  readonly retryAfterSec?: number;

  constructor(kind: AiFailureKind, message: string, retryAfterSec?: number) {
    super(message);
    this.name = "AiError";
    this.kind = kind;
    this.retryAfterSec = retryAfterSec;
  }
}

/*
 * The anonymous Pollinations tier allows roughly one reply per IP every
 * 45 seconds. When it says "slow down", we stop calling it for the stated
 * window and let the curated local guidance answer instead. Without this,
 * every screen would spend up to 30 seconds discovering the same limit.
 */
let cooldownUntil = 0;

export function getCooldownRemainingMs(): number {
  return Math.max(0, cooldownUntil - Date.now());
}

function parseRetryAfter(value: string | null, bodyText: string): number {
  const header = Number(value);
  if (Number.isFinite(header) && header > 0) return Math.min(90, Math.ceil(header));

  const match = bodyText.match(/retry after\s+(\d+)\s*s/i);
  if (match) return Math.min(90, Math.max(1, Number(match[1])));

  return 45;
}

function activateCooldown(seconds: number) {
  cooldownUntil = Math.max(cooldownUntil, Date.now() + seconds * 1000);
}

export interface WireMessage {
  role: "system" | "user" | "assistant";
  content: string;
}

export interface CompletionOptions {
  json?: boolean;
  temperature?: number;
  maxTokens?: number;
  timeoutMs?: number;
}

async function fetchWithTimeout(
  url: string,
  init: RequestInit,
  timeoutMs: number,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") {
      throw new AiError("timeout", "The free assistant took too long to answer.");
    }
    throw new AiError("unavailable", "The free assistant could not be reached.");
  } finally {
    clearTimeout(timer);
  }
}

/** Direct, keyless call to the free Pollinations text API. */
export async function pollinationsComplete(
  messages: WireMessage[],
  options: CompletionOptions = {},
): Promise<string> {
  const timeoutMs = options.timeoutMs ?? DEFAULT_TIMEOUT_MS;

  const cooling = getCooldownRemainingMs();
  if (cooling > 0) {
    throw new AiError(
      "rate-limit",
      "The free assistant is cooling down.",
      Math.ceil(cooling / 1000),
    );
  }

  const body: Record<string, unknown> = {
    model: FREE_AI_MODEL,
    messages,
    temperature: options.temperature ?? 0.35,
    max_tokens: options.maxTokens ?? 700,
  };
  if (options.json) body.response_format = { type: "json_object" };

  const res = await fetchWithTimeout(
    DIRECT_ENDPOINT,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    },
    timeoutMs,
  );

  if (res.status === 402 || res.status === 429) {
    const bodyText = await res.text().catch(() => "");
    const seconds = parseRetryAfter(res.headers.get("retry-after"), bodyText);
    activateCooldown(seconds);
    throw new AiError(
      "rate-limit",
      "The free assistant is busy right now.",
      seconds,
    );
  }
  if (!res.ok) {
    throw new AiError("unavailable", `The free assistant returned ${res.status}.`);
  }

  let data: unknown;
  try {
    data = await res.json();
  } catch {
    throw new AiError("bad-response", "The free assistant sent an unreadable reply.");
  }

  const content = (data as { choices?: Array<{ message?: { content?: unknown } }> })
    ?.choices?.[0]?.message?.content;
  if (typeof content !== "string" || !content.trim()) {
    throw new AiError("bad-response", "The free assistant sent an empty reply.");
  }

  return toPlainText(content);
}

/** Try the same-origin middleware; return null when it is not available. */
export async function sameOriginPost<T>(
  path: string,
  body: Record<string, unknown>,
  timeoutMs = DEFAULT_TIMEOUT_MS,
): Promise<T | null> {
  try {
    const res = await fetchWithTimeout(
      path,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      },
      timeoutMs,
    );
    if (!res.ok) {
      if (res.status === 402 || res.status === 429) {
        const bodyText = await res.text().catch(() => "");
        activateCooldown(parseRetryAfter(res.headers.get("retry-after"), bodyText));
      }
      return null;
    }
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

/**
 * Use the middleware when it is running, otherwise call the free API
 * directly from the browser. Throws AiError only when both routes fail.
 */
export async function completeWithFallback(
  proxyPath: string,
  proxyBody: Record<string, unknown>,
  messages: WireMessage[],
  options: CompletionOptions = {},
): Promise<{ text: string; source: "proxy" | "direct" }> {
  const proxy = await sameOriginPost<{ reply?: unknown }>(proxyPath, proxyBody);
  if (proxy && typeof proxy.reply === "string" && proxy.reply.trim()) {
    return { text: toPlainText(proxy.reply), source: "proxy" };
  }

  const text = await pollinationsComplete(messages, options);
  return { text, source: "direct" };
}
