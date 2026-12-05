import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ArrowUpRight,
  ChatCircleDots,
  CircleNotch,
  ClockCounterClockwise,
  LockSimple,
  Microphone,
  PaperPlaneTilt,
  Play,
  Radio,
  Sparkle,
  Stop,
  X,
} from "@phosphor-icons/react";
import { useLang } from "../i18n";
import { chat, drama } from "../lib/assistantApi";
import type { ChatMessage, DramaResponse } from "../lib/assistantApi";
import { useDictation } from "../lib/useDictation";
import { useSpeech } from "../lib/useSpeech";

const TOPICS = [
  { id: "agency", key: "assistant.topic.agency" },
  { id: "passport", key: "assistant.topic.passport" },
  { id: "help", key: "assistant.topic.help" },
] as const;

const QUICK_PROMPTS = [
  { key: "assistant.quick.fee", fallback: "An agency asked me to pay a fee before I travel. Is that normal?" },
  { key: "assistant.quick.passport", fallback: "My employer wants to keep my passport. What should I do?" },
  { key: "assistant.quick.agency", fallback: "How can I check whether a recruitment agency is licensed?" },
] as const;

export default function MengedeAssistant() {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const speech = useSpeech();

  const [open, setOpen] = useState(false);
  const [tab, setTab] = useState<"chat" | "drama">("chat");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);
  const [offline, setOffline] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [activeSpeech, setActiveSpeech] = useState<string | null>(null);

  const [rate, setRate] = useState(1);
  const [pitch, setPitch] = useState(1);
  const [dramaTopic, setDramaTopic] = useState("agency");
  const [dramaResult, setDramaResult] = useState<DramaResponse | null>(null);
  const [dramaLoading, setDramaLoading] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const dictation = useDictation(lang, setInput, (message) => setNotice(message));

  /* Open from the dashboard card, not only from the floating button. */
  useEffect(() => {
    const openAssistant = () => {
      setOpen(true);
      setTab("chat");
    };
    window.addEventListener("mengede:open-assistant", openAssistant);
    return () => window.removeEventListener("mengede:open-assistant", openAssistant);
  }, []);

  useEffect(() => {
    if (open) {
      const timer = window.setTimeout(() => inputRef.current?.focus(), 120);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [open]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, sending, tab]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    if (!speech.playing) setActiveSpeech(null);
  }, [speech.playing]);

  const stopSpeaking = useCallback(() => {
    speech.stop();
    setActiveSpeech(null);
  }, [speech]);

  const send = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || sending) return;

      const nextMessages: ChatMessage[] = [
        ...messages.slice(-18),
        { role: "user", content: text },
      ];
      setMessages(nextMessages);
      setInput("");
      setSending(true);
      setOffline(false);
      setNotice(null);
      stopSpeaking();

      try {
        const result = await chat(nextMessages, lang);
        setMessages((current) => [
          ...current,
          { role: "assistant", content: result.reply },
        ]);
        setOffline(Boolean(result.offline));
      } catch (error) {
        setNotice(
          error instanceof Error
            ? error.message
            : t("assistant.error"),
        );
      } finally {
        setSending(false);
      }
    },
    [lang, messages, sending, stopSpeaking, t],
  );

  const handlePlayReply = useCallback(
    (id: string, text: string) => {
      if (activeSpeech === id && speech.playing) {
        stopSpeaking();
        return;
      }
      const started = speech.speak(text, lang, { rate, pitch });
      if (started) {
        setActiveSpeech(id);
      } else {
        setNotice(t("assistant.speechUnsupported"));
      }
    },
    [activeSpeech, lang, pitch, rate, speech, stopSpeaking, t],
  );

  const generateDrama = useCallback(async () => {
    setDramaLoading(true);
    setDramaResult(null);
    stopSpeaking();
    try {
      const result = await drama(dramaTopic, lang);
      setDramaResult(result);
    } catch {
      setNotice(t("assistant.error"));
    } finally {
      setDramaLoading(false);
    }
  }, [dramaTopic, lang, stopSpeaking, t]);

  const startNewChat = useCallback(() => {
    setMessages([]);
    setInput("");
    setOffline(false);
    setNotice(null);
    setTab("chat");
    stopSpeaking();
    window.setTimeout(() => inputRef.current?.focus(), 50);
  }, [stopSpeaking]);

  const quickPrompt = (key: string, fallback: string) => {
    const translated = t(key);
    send(translated === key ? fallback : translated);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-label={t("assistant.open")}
        aria-expanded={open}
        aria-controls="berhan-panel"
        className={`fixed bottom-5 right-5 z-50 grid size-14 place-items-center rounded-full bg-ink text-cream shadow-[0_18px_40px_-14px_rgba(23,63,70,0.7)] transition-transform hover:scale-105 ${
          open ? "rotate-0" : ""
        }`}
      >
        {open ? <X size={24} weight="bold" /> : <ChatCircleDots size={26} weight="fill" />}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <motion.button
              type="button"
              aria-label={t("assistant.close")}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={reduce ? undefined : { opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-30 cursor-default bg-ink/25 backdrop-blur-[1px] sm:bg-ink/10"
            />

            <motion.section
              id="berhan-panel"
              role="dialog"
              aria-modal="true"
              aria-labelledby="berhan-title"
              initial={reduce ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: 24 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
              className="fixed bottom-20 left-4 right-4 z-40 flex max-h-[78vh] flex-col overflow-hidden rounded-2xl border border-ink/15 bg-white shadow-2xl sm:left-auto sm:w-[440px]"
            >
              <header className="flex items-start justify-between gap-3 border-b border-ink/10 px-4 py-3">
                <div>
                  <h2 id="berhan-title" className="font-display text-[19px] font-semibold leading-tight text-ink">
                    {t("assistant.open")}
                  </h2>
                  <p className="mt-0.5 flex items-center gap-1.5 text-[12px] text-ink/55">
                    <LockSimple size={13} weight="duotone" aria-hidden />
                    {t("assistant.free")}
                  </p>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={startNewChat}
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-[12px] font-semibold text-ink/65 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <ClockCounterClockwise size={15} weight="bold" aria-hidden />
                    {t("assistant.newChat")}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label={t("assistant.close")}
                    className="grid size-8 place-items-center rounded-full text-ink/60 transition-colors hover:bg-ink/5 hover:text-ink"
                  >
                    <X size={18} weight="bold" aria-hidden />
                  </button>
                </div>
              </header>

              <div role="tablist" aria-label={t("assistant.open")} className="flex border-b border-ink/10">
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "chat"}
                  onClick={() => setTab("chat")}
                  className={`flex-1 py-2.5 text-[14px] font-semibold transition-colors ${
                    tab === "chat"
                      ? "border-b-2 border-ink text-ink"
                      : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {t("assistant.chat")}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={tab === "drama"}
                  onClick={() => setTab("drama")}
                  className={`flex-1 py-2.5 text-[14px] font-semibold transition-colors ${
                    tab === "drama"
                      ? "border-b-2 border-ink text-ink"
                      : "text-ink/60 hover:text-ink"
                  }`}
                >
                  {t("assistant.drama")}
                </button>
              </div>

              {tab === "chat" && (
                <div role="tabpanel" className="flex min-h-0 flex-1 flex-col">
                  {offline && (
                    <div className="border-b border-gold/40 bg-[#FBF1E6] px-4 py-2.5 text-[13px] leading-relaxed text-[#6B4423]">
                      {t("assistant.offlineNote")}
                    </div>
                  )}
                  {notice && (
                    <div className="flex items-start justify-between gap-2 border-b border-ink/10 bg-cream px-4 py-2.5 text-[13px] leading-relaxed text-ink/75">
                      <span>{notice}</span>
                      <button
                        type="button"
                        onClick={() => setNotice(null)}
                        className="shrink-0 font-semibold text-ink/50 hover:text-ink"
                      >
                        {t("assistant.dismiss")}
                      </button>
                    </div>
                  )}

                  <div
                    ref={listRef}
                    role="log"
                    aria-live="polite"
                    aria-label={t("assistant.chat")}
                    className="min-h-[180px] flex-1 overflow-y-auto px-4 py-3"
                  >
                    {messages.length === 0 && !sending && (
                      <div className="py-3">
                        <p className="text-[14px] leading-relaxed text-ink/75">
                          {t("assistant.intro")}
                        </p>
                        <div className="mt-3 flex flex-wrap gap-2">
                          {QUICK_PROMPTS.map((prompt) => (
                            <button
                              key={prompt.key}
                              type="button"
                              onClick={() => quickPrompt(prompt.key, prompt.fallback)}
                              className="rounded-full border border-ink/15 bg-cream px-3 py-1.5 text-left text-[13px] font-medium text-ink/80 transition-colors hover:border-ink/35 hover:bg-white"
                            >
                              {t(prompt.key) === prompt.key ? prompt.fallback : t(prompt.key)}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {messages.map((message, index) => {
                      const id = `chat-${index}`;
                      const isAssistant = message.role === "assistant";
                      return (
                        <div
                          key={id}
                          className={`mb-3 ${isAssistant ? "" : "text-right"}`}
                        >
                          <div
                            className={`inline-block max-w-[88%] whitespace-pre-line rounded-2xl px-4 py-2.5 text-left text-[15px] leading-relaxed ${
                              isAssistant
                                ? "bg-cream-deep text-ink"
                                : "bg-ink text-cream"
                            }`}
                          >
                            {message.content}
                          </div>
                          {isAssistant && (
                            <div className="mt-1 flex items-center gap-2">
                              {speech.supported && (
                                <button
                                  type="button"
                                  onClick={() => handlePlayReply(id, message.content)}
                                  className="inline-flex items-center gap-1 text-[12px] font-medium text-sage hover:text-ink"
                                  aria-label={t("assistant.play")}
                                >
                                  {speech.playing && activeSpeech === id ? (
                                    <Stop size={13} weight="bold" aria-hidden />
                                  ) : (
                                    <Play size={13} weight="fill" aria-hidden />
                                  )}
                                  {speech.playing && activeSpeech === id
                                    ? t("assistant.stop")
                                    : t("assistant.play")}
                                </button>
                              )}
                            </div>
                          )}
                        </div>
                      );
                    })}

                    {sending && (
                      <div className="mb-3">
                        <div className="inline-flex items-center gap-2 rounded-2xl bg-cream-deep px-4 py-2.5 text-[15px] text-ink/60">
                          <CircleNotch size={16} className="animate-spin" aria-hidden />
                          {t("assistant.thinking")}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-ink/10 px-4 py-2 text-[12px] text-ink/60">
                    <label className="flex items-center gap-2">
                      {t("assistant.speed")}
                      <input
                        type="range"
                        min="0.75"
                        max="1.5"
                        step="0.05"
                        value={rate}
                        onChange={(event) => setRate(Number(event.target.value))}
                        className="w-16 accent-[#173f46]"
                      />
                    </label>
                    <label className="flex items-center gap-2">
                      {t("assistant.pitch")}
                      <input
                        type="range"
                        min="0.7"
                        max="1.4"
                        step="0.05"
                        value={pitch}
                        onChange={(event) => setPitch(Number(event.target.value))}
                        className="w-16 accent-[#173f46]"
                      />
                    </label>
                  </div>

                  <div className="border-t border-ink/10 px-4 pb-3 pt-2">
                    <p className="mb-2 text-[11px] leading-snug text-ink/50">
                      {t("assistant.consent")}{" "}
                      <Link
                        to="/privacy"
                        onClick={() => setOpen(false)}
                        className="underline decoration-ink/20 underline-offset-2 hover:text-ink"
                      >
                        {t("nav.privacy")}
                      </Link>
                    </p>
                    <div className="flex items-center gap-2">
                      <input
                        ref={inputRef}
                        type="text"
                        value={input}
                        onChange={(event) => setInput(event.target.value)}
                        onKeyDown={(event) => {
                          if (event.key === "Enter") send(input);
                        }}
                        placeholder={t("assistant.placeholder")}
                        aria-label={t("assistant.placeholder")}
                        maxLength={1200}
                        className="min-w-0 flex-1 rounded-full border border-ink/15 bg-cream px-4 py-2.5 text-[15px] text-ink placeholder:text-ink/40 focus:border-sage focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          dictation.listening ? dictation.stop() : dictation.start()
                        }
                        aria-label={t("assistant.mic")}
                        aria-pressed={dictation.listening}
                        title={
                          dictation.supported
                            ? t("assistant.mic")
                            : t("assistant.micUnsupported")
                        }
                        className={`grid size-10 shrink-0 place-items-center rounded-full transition-colors ${
                          dictation.listening
                            ? "bg-[#B4552D] text-white"
                            : dictation.supported
                              ? "bg-cream-deep text-ink hover:bg-ink/10"
                              : "cursor-not-allowed bg-cream-deep/60 text-ink/30"
                        }`}
                      >
                        <Microphone
                          size={20}
                          weight={dictation.listening ? "fill" : "regular"}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => send(input)}
                        disabled={!input.trim() || sending}
                        aria-label={t("assistant.send")}
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-ink text-cream transition-opacity disabled:opacity-40"
                      >
                        <PaperPlaneTilt size={20} weight="fill" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {tab === "drama" && (
                <div role="tabpanel" className="flex min-h-0 flex-1 flex-col overflow-y-auto px-4 py-4">
                  <p className="text-[14px] leading-relaxed text-ink/70">
                    {t("assistant.dramaIntro")}
                  </p>
                  <div className="mt-3 flex items-center gap-2">
                    <Radio size={18} weight="duotone" aria-hidden className="text-sage" />
                    <select
                      value={dramaTopic}
                      onChange={(event) => setDramaTopic(event.target.value)}
                      className="flex-1 rounded-md border border-ink/15 bg-white px-3 py-2 text-[15px] text-ink"
                      aria-label={t("assistant.drama")}
                    >
                      {TOPICS.map((topic) => (
                        <option key={topic.id} value={topic.id}>
                          {t(topic.key)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    onClick={generateDrama}
                    disabled={dramaLoading}
                    className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-cream transition-opacity disabled:opacity-50"
                  >
                    {dramaLoading ? (
                      <CircleNotch size={18} className="animate-spin" aria-hidden />
                    ) : (
                      <Sparkle size={18} weight="fill" aria-hidden />
                    )}
                    {dramaLoading ? t("assistant.generating") : t("assistant.generate")}
                  </button>

                  {dramaResult && (
                    <div className="mt-4">
                      {dramaResult.offline && (
                        <p className="mb-3 rounded-lg border border-gold/40 bg-[#FBF1E6] px-3 py-2 text-[12px] leading-relaxed text-[#6B4423]">
                          {t("assistant.offlineNote")}
                        </p>
                      )}
                      {speech.supported && (
                        <button
                          type="button"
                          onClick={() => {
                            if (activeSpeech === "drama" && speech.playing) {
                              stopSpeaking();
                            } else if (
                              speech.speak(dramaResult.transcript, lang, { rate, pitch })
                            ) {
                              setActiveSpeech("drama");
                            } else {
                              setNotice(t("assistant.speechUnsupported"));
                            }
                          }}
                          className="mb-3 inline-flex items-center gap-2 rounded-full bg-sage px-4 py-2 text-[14px] font-semibold text-white"
                        >
                          {speech.playing && activeSpeech === "drama" ? (
                            <Stop size={16} weight="bold" />
                          ) : (
                            <Play size={16} weight="fill" />
                          )}
                          {speech.playing && activeSpeech === "drama"
                            ? t("assistant.stop")
                            : t("assistant.play")}
                        </button>
                      )}
                      <h3 className="text-[12px] font-semibold uppercase tracking-wider text-ink/50">
                        {t("assistant.transcript")}
                      </h3>
                      <div className="mt-2 whitespace-pre-line rounded-xl bg-cream-deep p-4 text-[15px] leading-relaxed text-ink">
                        {dramaResult.transcript}
                      </div>
                    </div>
                  )}

                  <Link
                    to="/learn"
                    onClick={() => setOpen(false)}
                    className="mt-5 inline-flex items-center gap-1.5 self-start text-[13px] font-semibold text-sage hover:text-ink"
                  >
                    {t("common.learnMore")}
                    <ArrowUpRight size={14} weight="bold" aria-hidden />
                  </Link>
                </div>
              )}
            </motion.section>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
