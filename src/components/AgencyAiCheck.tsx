import { useState, type FormEvent, type ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { toast } from "sonner";
import {
  ChatCircleText,
  CircleNotch,
  Play,
  ShieldCheck,
  ShieldWarning,
  Sparkle,
  Stop,
  WarningCircle,
} from "@phosphor-icons/react";
import { useLang } from "../i18n";
import {
  analyzeAgency,
  type AgencyAnalysis,
  type RiskLevel,
} from "../lib/assistantApi";
import { useSpeech } from "../lib/useSpeech";

/* ------------------------------------------------------------------ */
/*  Constants                                                          */
/* ------------------------------------------------------------------ */

const RISK_STYLE: Record<RiskLevel, { chip: string; labelKey: string }> = {
  LOW: { chip: "border-sage/40 bg-sage/15 text-[#2F5C54]", labelKey: "agency.ai.risk.LOW" },
  MEDIUM: { chip: "border-[#D69A68]/60 bg-[#FBF1E6] text-[#8A5126]", labelKey: "agency.ai.risk.MEDIUM" },
  HIGH: { chip: "border-[#B4552D]/60 bg-[#F7E4D6] text-[#7C3A1D]", labelKey: "agency.ai.risk.HIGH" },
  UNKNOWN: { chip: "border-ink/25 bg-white text-ink/70", labelKey: "agency.ai.risk.UNKNOWN" },
};

const LABEL_CLASS =
  "block text-[13px] font-medium uppercase tracking-[0.18em] text-ink/65";
const INPUT_CLASS =
  "mt-2 w-full rounded-xl border border-ink/20 bg-white px-3.5 py-3 text-[16px] text-ink placeholder:text-ink/40 focus:border-ink/45 focus:outline-none";

function RiskChip({ level }: { level: RiskLevel }) {
  const { t } = useLang();
  const style = RISK_STYLE[level] ?? RISK_STYLE.UNKNOWN;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-semibold ${style.chip}`}
    >
      {level === "HIGH" ? (
        <ShieldWarning size={14} weight="bold" aria-hidden />
      ) : level === "LOW" ? (
        <ShieldCheck size={14} weight="bold" aria-hidden />
      ) : (
        <WarningCircle size={14} weight="bold" aria-hidden />
      )}
      {t(style.labelKey)}
    </span>
  );
}

function ItemList({
  title,
  items,
  icon,
}: {
  title: string;
  items: string[];
  icon: ReactNode;
}) {
  if (items.length === 0) return null;
  return (
    <div>
      <h3 className="flex items-center gap-2 font-display text-[17px] font-semibold text-ink">
        {icon}
        {title}
      </h3>
      <ul className="mt-3 space-y-2.5">
        {items.map((item) => (
          <li key={item} className="flex gap-2.5 text-[16px] leading-relaxed text-ink/80">
            <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
            <span className="text-pretty">{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Component                                                          */
/* ------------------------------------------------------------------ */

export default function AgencyAiCheck({
  onOpenDirectory,
}: {
  onOpenDirectory?: () => void;
}) {
  const { t, lang } = useLang();
  const reduce = useReducedMotion();
  const speech = useSpeech();

  const [name, setName] = useState("");
  const [country, setCountry] = useState("");
  const [jobType, setJobType] = useState("");
  const [fees, setFees] = useState("");
  const [promises, setPromises] = useState("");

  const [loading, setLoading] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [result, setResult] = useState<AgencyAnalysis | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!name.trim()) {
      setNameError(true);
      return;
    }
    setNameError(false);
    setLoading(true);
    if (speech.playing) speech.stop();
    try {
      const data = await analyzeAgency(
        { name: name.trim(), country, jobType, fees, promises },
        lang,
      );
      setResult(data);
    } catch (error) {
      toast.error(
        error instanceof Error && error.message
          ? error.message
          : t("agency.ai.error"),
      );
    } finally {
      setLoading(false);
    }
  }

  function handleListen() {
    if (!result) return;
    if (speech.playing) {
      speech.stop();
      return;
    }
    const script = [result.summary, ...result.redFlags].filter(Boolean).join(". ");
    const started = speech.speak(script, lang, { rate: 0.95 });
    if (!started) toast.error(t("assistant.speechUnsupported"));
  }

  const fade = reduce
    ? {}
    : { initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0 } };

  return (
    <section className="mt-8">
      <div className="flex flex-col gap-3 rounded-xl border border-[#D69A68]/45 bg-[#FBF1E6] p-4 sm:flex-row sm:items-start">
        <Sparkle size={20} weight="duotone" aria-hidden className="mt-0.5 shrink-0 text-[#A2622F]" />
        <p className="text-[15px] leading-relaxed text-[#6B4423]">{t("agency.ai.disclaimer")}</p>
      </div>

      <div className="mt-6 rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] sm:p-8">
        <h2 className="font-display text-[22px] font-semibold leading-snug text-ink text-balance">
          {t("agency.ai.title")}
        </h2>
        <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink/75 text-pretty">
          {t("agency.ai.lede")}
        </p>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-5 @container sm:grid-cols-2">
          <div>
            <label htmlFor="ai-agency-name" className={LABEL_CLASS}>
              {t("agency.ai.name")} <span className="text-[#A2622F]">*</span>
            </label>
            <input
              id="ai-agency-name"
              type="text"
              required
              value={name}
              onChange={(event) => {
                setName(event.target.value);
                if (nameError) setNameError(false);
              }}
              placeholder={t("agency.ai.namePh")}
              aria-invalid={nameError}
              aria-describedby={nameError ? "ai-agency-name-error" : undefined}
              className={INPUT_CLASS}
            />
            {nameError && (
              <p id="ai-agency-name-error" className="mt-2 text-[14px] font-medium text-[#B4552D]">
                {t("agency.ai.nameRequired")}
              </p>
            )}
          </div>

          <div>
            <label htmlFor="ai-agency-country" className={LABEL_CLASS}>
              {t("agency.ai.country")}
            </label>
            <input
              id="ai-agency-country"
              type="text"
              value={country}
              onChange={(event) => setCountry(event.target.value)}
              placeholder={t("agency.ai.countryPh")}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="ai-agency-job" className={LABEL_CLASS}>
              {t("agency.ai.jobType")}
            </label>
            <input
              id="ai-agency-job"
              type="text"
              value={jobType}
              onChange={(event) => setJobType(event.target.value)}
              placeholder={t("agency.ai.jobTypePh")}
              className={INPUT_CLASS}
            />
          </div>

          <div>
            <label htmlFor="ai-agency-fees" className={LABEL_CLASS}>
              {t("agency.ai.fees")}
            </label>
            <input
              id="ai-agency-fees"
              type="text"
              value={fees}
              onChange={(event) => setFees(event.target.value)}
              placeholder={t("agency.ai.feesPh")}
              className={INPUT_CLASS}
            />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="ai-agency-promises" className={LABEL_CLASS}>
              {t("agency.ai.promises")}
            </label>
            <textarea
              id="ai-agency-promises"
              rows={4}
              value={promises}
              onChange={(event) => setPromises(event.target.value)}
              placeholder={t("agency.ai.promisesPh")}
              className={`${INPUT_CLASS} resize-y leading-relaxed`}
            />
          </div>

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex h-[50px] w-full items-center justify-center gap-2 rounded-xl bg-ink px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-[#1F545C] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
            >
              {loading ? (
                <CircleNotch size={17} weight="bold" aria-hidden className="animate-spin" />
              ) : (
                <Sparkle size={17} weight="fill" aria-hidden />
              )}
              {loading ? t("agency.ai.analyzing") : t("agency.ai.submit")}
            </button>
          </div>
        </form>
      </div>

      <AnimatePresence mode="wait">
        {result && (
          <motion.article
            key="result"
            {...fade}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-6 rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_18px_40px_-30px_rgba(23,63,70,0.55)] sm:p-8"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <RiskChip level={result.riskLevel} />
              {speech.supported && (
                <button
                  type="button"
                  onClick={handleListen}
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-4 py-2 text-[14px] font-semibold text-ink transition-colors hover:border-ink/45"
                >
                  {speech.playing ? (
                    <Stop size={15} weight="fill" aria-hidden />
                  ) : (
                    <Play size={15} weight="fill" aria-hidden />
                  )}
                  {speech.playing ? t("agency.ai.stop") : t("agency.ai.listen")}
                </button>
              )}
            </div>

            {result.offline && (
              <p className="mt-4 rounded-lg border border-gold/40 bg-[#FBF1E6] px-3 py-2 text-[13px] leading-relaxed text-[#6B4423]">
                {t("assistant.offlineNote")}
              </p>
            )}

            <div className="mt-6">
              <h3 className="flex items-center gap-2 font-display text-[17px] font-semibold text-ink">
                <Sparkle size={17} weight="duotone" aria-hidden className="text-[#A2622F]" />
                {t("agency.ai.summary")}
              </h3>
              <p className="mt-3 text-[16px] leading-relaxed text-ink/85 text-pretty">
                {result.summary}
              </p>
            </div>

            <div className="mt-7 grid gap-7 sm:grid-cols-2">
              <ItemList
                title={t("agency.ai.redFlags")}
                items={result.redFlags ?? []}
                icon={<WarningCircle size={18} weight="duotone" aria-hidden className="text-[#B4552D]" />}
              />
              <ItemList
                title={t("agency.ai.safeSteps")}
                items={result.safeSteps ?? []}
                icon={<ShieldCheck size={18} weight="duotone" aria-hidden className="text-[#2F5C54]" />}
              />
              <ItemList
                title={t("agency.ai.questions")}
                items={result.questionsToAsk ?? []}
                icon={<ChatCircleText size={18} weight="duotone" aria-hidden className="text-ink/70" />}
              />
            </div>

            <p className="mt-7 border-t border-ink/10 pt-5 text-[14px] leading-relaxed text-ink/65">
              {t("agency.ai.resultNote")}
            </p>
          </motion.article>
        )}
      </AnimatePresence>

      <div className="mt-8 rounded-2xl border border-ink/12 bg-[#F3EDE2]/60 p-6">
        <h2 className="text-[13px] font-medium uppercase tracking-[0.18em] text-ink/60">
          {t("support.title")}
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-ink/75">
          {t("support.disclaimer")}
        </p>
        {onOpenDirectory && (
          <button
            type="button"
            onClick={onOpenDirectory}
            className="mt-4 inline-flex items-center gap-2 rounded-full border border-ink/20 bg-white px-4 py-2 text-[14px] font-semibold text-ink transition-colors hover:border-ink/45"
          >
            {t("agency.ai.offline.cta")}
          </button>
        )}
      </div>
    </section>
  );
}