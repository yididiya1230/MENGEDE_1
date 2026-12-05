/* ------------------------------------------------------------------ */
/*  Mengede assistant API — Vite middleware                            */
/*  Free, keyless text AI through Pollinations. No database, no auth.  */
/*  The browser can also call the same free service directly, so the   */
/*  chat keeps working on a static build.                              */
/* ------------------------------------------------------------------ */

import type { IncomingMessage, ServerResponse } from "node:http";
import {
  AGENCY_PROMPT,
  asLang,
  buildChatMessages,
  dramaPrompt,
  extractJsonObject,
  langName,
  toPlainText,
} from "./src/lib/aiPrompts";
import { AiError, pollinationsComplete } from "./src/lib/freeAi";

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

const MAX_BODY_BYTES = 200_000;
const RATE_WINDOW_MS = 60_000;
const RATE_LIMIT = 60;

const rateHits = new Map<string, number[]>();

function clientKey(req: IncomingMessage): string {
  const forwarded = req.headers["x-forwarded-for"];
  const first = Array.isArray(forwarded) ? forwarded[0] : forwarded;
  return (first?.split(",")[0] || req.socket.remoteAddress || "local").trim();
}

function isRateLimited(req: IncomingMessage): boolean {
  const key = clientKey(req);
  const now = Date.now();
  const recent = (rateHits.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);
  recent.push(now);
  rateHits.set(key, recent);
  if (rateHits.size > 500) {
    for (const [ip, times] of rateHits) {
      if (!times.some((time) => now - time < RATE_WINDOW_MS)) rateHits.delete(ip);
    }
  }
  return recent.length > RATE_LIMIT;
}

function readBody(req: IncomingMessage): Promise<string> {
  return new Promise((resolve, reject) => {
    const chunks: Buffer[] = [];
    let size = 0;
    req.on("data", (chunk: Buffer) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new AiError("bad-response", "Request body is too large."));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf-8")));
    req.on("error", reject);
  });
}

function json(res: ServerResponse, code: number, obj: unknown) {
  res.writeHead(code, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  res.end(JSON.stringify(obj));
}

function errorStatus(error: unknown): number {
  if (error instanceof AiError) {
    if (error.kind === "rate-limit") return 429;
    if (error.kind === "timeout") return 504;
  }
  return 502;
}

function errorMessage(error: unknown): string {
  if (error instanceof AiError) {
    switch (error.kind) {
      case "rate-limit":
        return "The free assistant is busy. Please wait a moment and try again.";
      case "timeout":
        return "The free assistant took too long to answer. Please try again.";
      case "bad-response":
        return "The free assistant sent an unreadable answer. Please try again.";
      default:
        return "The free assistant could not be reached. Please try again.";
    }
  }
  return "The assistant could not complete that request.";
}

/* ------------------------------------------------------------------ */
/*  Routes                                                             */
/* ------------------------------------------------------------------ */

async function handleChat(body: Record<string, unknown>, res: ServerResponse) {
  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    json(res, 400, { error: "A message is required." });
    return;
  }

  const lang = asLang(body.lang);
  const history = Array.isArray(body.history)
    ? body.history
        .filter(
          (turn): turn is { role: "user" | "assistant"; content: string } =>
            Boolean(turn) &&
            typeof turn === "object" &&
            typeof (turn as { content?: unknown }).content === "string" &&
            ((turn as { role?: unknown }).role === "user" ||
              (turn as { role?: unknown }).role === "assistant"),
        )
        .slice(-12)
    : [];

  const reply = await pollinationsComplete(buildChatMessages(message, history, lang));
  json(res, 200, { reply });
}

async function handleDrama(body: Record<string, unknown>, res: ServerResponse) {
  const topic = ["agency", "passport", "help"].includes(String(body.topic))
    ? String(body.topic)
    : "agency";
  const lang = asLang(body.lang);

  const transcript = await pollinationsComplete(
    [
      {
        role: "system",
        content:
          "You are a careful, hopeful radio-drama writer for a safety education app. Use plain text only.",
      },
      { role: "user", content: dramaPrompt(topic, lang) },
    ],
    { temperature: 0.6, maxTokens: 500 },
  );

  json(res, 200, { transcript });
}

async function handleAgencyAnalyze(
  body: Record<string, unknown>,
  res: ServerResponse,
) {
  const field = (name: string) =>
    typeof body[name] === "string" ? (body[name] as string).slice(0, 2000) : "";
  const lang = asLang(body.lang);

  const offer = [
    "Agency name: " + (field("name") || "not given"),
    "Destination country: " + (field("country") || "not given"),
    "Job type: " + (field("jobType") || "not given"),
    "Fees requested from the worker: " + (field("fees") || "not given"),
    "Promises and offer details: " + (field("promises") || "not given"),
  ].join("\n");

  const text = await pollinationsComplete(
    [
      {
        role: "system",
        content: `${AGENCY_PROMPT} Requested language: ${langName(lang)}.`,
      },
      {
        role: "user",
        content: `A woman in Ethiopia was given this offer. Check it for warning patterns.\n${offer}`,
      },
    ],
    { json: true, temperature: 0.25, maxTokens: 800 },
  );

  const parsed = extractJsonObject(text);
  if (!parsed || typeof parsed !== "object") {
    throw new AiError("bad-response", "The free assistant did not return a checklist.");
  }

  /* Normalise the fields the UI expects without passing through stray text. */
  const value = parsed as Record<string, unknown>;
  const list = (items: unknown): string[] =>
    Array.isArray(items)
      ? items
          .filter((item): item is string => typeof item === "string")
          .map((item) => toPlainText(item))
          .filter(Boolean)
          .slice(0, 5)
      : [];

  json(res, 200, {
    riskLevel: ["LOW", "MEDIUM", "HIGH", "UNKNOWN"].includes(String(value.riskLevel))
      ? value.riskLevel
      : "UNKNOWN",
    summary:
      typeof value.summary === "string"
        ? toPlainText(value.summary)
        : "The details were not enough for a reliable pattern check.",
    redFlags: list(value.redFlags),
    safeSteps: list(value.safeSteps),
    questionsToAsk: list(value.questionsToAsk),
  });
}

/* ------------------------------------------------------------------ */
/*  Main handler                                                       */
/* ------------------------------------------------------------------ */

export async function handleAssistantApi(
  req: IncomingMessage,
  res: ServerResponse,
): Promise<boolean> {
  let pathname = "";
  try {
    pathname = new URL(req.url || "/", "http://localhost").pathname;
  } catch {
    return false;
  }

  const route = {
    "/api/assistant/chat": handleChat,
    "/api/assistant/drama": handleDrama,
    "/api/agency/analyze": handleAgencyAnalyze,
  }[pathname];

  if (!route) return false;

  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    json(res, 405, { error: "Method not allowed." });
    return true;
  }

  if (isRateLimited(req)) {
    res.setHeader("Retry-After", "60");
    json(res, 429, {
      error: "The free assistant is busy. Please wait a minute and try again.",
    });
    return true;
  }

  try {
    const raw = await readBody(req);
    let body: Record<string, unknown>;
    try {
      body = JSON.parse(raw || "{}") as Record<string, unknown>;
    } catch {
      json(res, 400, { error: "The request was not valid JSON." });
      return true;
    }
    await route(body, res);
  } catch (error) {
    if (error instanceof AiError && error.retryAfterSec) {
      res.setHeader("Retry-After", String(error.retryAfterSec));
    }
    json(res, errorStatus(error), { error: errorMessage(error) });
  }

  return true;
}
