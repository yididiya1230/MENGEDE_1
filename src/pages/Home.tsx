import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Buildings,
  ChatCircleDots,
  CheckCircle,
  HandHeart,
  Lifebuoy,
  Lock,
  Question,
  Sparkle,
  Users,
} from "@phosphor-icons/react";
import { useLang } from "../i18n";
import { getLesson, lessons } from "../data/lessons";
import { clearProgress, useProgress } from "../lib/progress";

const MODULES = [
  {
    to: "/learn",
    key: "learn",
    icon: BookOpen,
    number: "01",
    plate: "bg-sage/15 text-sage",
  },
  {
    to: "/agencies",
    key: "agency",
    icon: Buildings,
    number: "02",
    plate: "bg-gold/25 text-[#A2622F]",
  },
  {
    to: "/quiz",
    key: "quiz",
    icon: Question,
    number: "03",
    plate: "bg-ink/10 text-ink",
  },
  {
    to: "/support",
    key: "support",
    icon: Lifebuoy,
    number: "04",
    plate: "bg-cream-deep text-ink",
  },
] as const;

const PROTECT = [
  { icon: HandHeart, title: "home.protect.1.title", body: "home.protect.1.body" },
  { icon: Users, title: "home.protect.2.title", body: "home.protect.2.body" },
  { icon: Lock, title: "home.protect.3.title", body: "home.protect.3.body" },
];

/**
 * Original route drawing: a learner's path with three milestones.
 * Hand-built line art rather than a stock photograph or generated image.
 */
function RouteMap() {
  const { t } = useLang();
  return (
    <figure className="relative rounded-2xl border border-ink/12 bg-[#FBF7EF] p-5 shadow-[0_18px_50px_-38px_rgba(23,63,70,0.6)]">
      <figcaption className="flex items-center justify-between gap-3 border-b border-ink/10 pb-3">
        <span className="font-display text-[15px] font-semibold text-ink">{t("home.map.title")}</span>
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">Mengede</span>
      </figcaption>

      <svg
        role="img"
        aria-label={t("home.map.alt")}
        viewBox="0 0 420 330"
        className="mt-2 w-full"
      >
        <g fill="none" stroke="#173F46" strokeLinecap="round">
          <path
            d="M62 288 C 62 240, 130 236, 150 205 C 174 168, 110 148, 132 116 C 152 88, 230 96, 250 68 C 268 42, 330 50, 352 36"
            strokeWidth="2.4"
            opacity="0.55"
          />
          <path
            d="M62 288 C 62 240, 130 236, 150 205 C 174 168, 110 148, 132 116 C 152 88, 230 96, 250 68 C 268 42, 330 50, 352 36"
            strokeWidth="1.2"
            strokeDasharray="2 9"
            opacity="0.55"
          />
        </g>

        {/* Start marker */}
        <g>
          <circle cx="62" cy="288" r="13" fill="#173F46" />
          <circle cx="62" cy="288" r="4" fill="#F3EDE2" />
          <text x="86" y="284" fill="#173F46" fontSize="14" fontWeight="600">{t("home.map.start")}</text>
          <text x="86" y="302" fill="#173F46" fontSize="11.5" opacity="0.65">{t("home.map.startNote")}</text>
        </g>

        {/* Milestone 1 */}
        <g>
          <circle cx="148" cy="206" r="17" fill="#F3EDE2" stroke="#5D8C83" strokeWidth="2" />
          <text x="148" y="211" textAnchor="middle" fill="#2F5C54" fontSize="13" fontWeight="700">01</text>
          <text x="110" y="244" fill="#173F46" fontSize="13" fontWeight="600">{t("home.map.learn")}</text>
        </g>

        {/* Milestone 2 */}
        <g>
          <circle cx="134" cy="114" r="17" fill="#F3EDE2" stroke="#D69A68" strokeWidth="2" />
          <text x="134" y="119" textAnchor="middle" fill="#8A5126" fontSize="13" fontWeight="700">02</text>
          <text x="158" y="110" fill="#173F46" fontSize="13" fontWeight="600">{t("home.map.check")}</text>
        </g>

        {/* Milestone 3 */}
        <g>
          <circle cx="350" cy="36" r="17" fill="#F3EDE2" stroke="#173F46" strokeWidth="2" />
          <text x="350" y="41" textAnchor="middle" fill="#173F46" fontSize="13" fontWeight="700">03</text>
          <text x="278" y="26" fill="#173F46" fontSize="13" fontWeight="600">{t("home.map.decide")}</text>
        </g>

        {/* Small ground marks, not decoration for its own sake */}
        <g stroke="#173F46" strokeWidth="1" opacity="0.18">
          <path d="M28 312 H 392" />
          <path d="M28 318 H 214" />
          <path d="M300 318 H 392" />
        </g>
      </svg>

      <p className="mt-1 text-[13px] leading-relaxed text-ink/55">
        {t("home.map.note")}
      </p>
    </figure>
  );
}

export default function Home() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const progress = useProgress();

  const total = lessons.length;
  const readCount = progress.lessons.length;
  const lastLesson = progress.lastLesson ? getLesson(progress.lastLesson) : null;
  const hasProgress = readCount > 0 || progress.quizBest !== null;
  const percent = total > 0 ? Math.round((readCount / total) * 100) : 0;
  const continueTo = lastLesson ? `/learn?lesson=${lastLesson.id}` : "/learn";

  return (
    <>
      {/* Opening — asymmetric editorial header with original route artwork */}
      <section className="border-b border-ink/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-14 lg:py-20">
          <div>
            <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
              <span aria-hidden className="h-px w-8 bg-gold" />
              {t("home.eyebrow")}
            </p>
            <h1 className="mt-5 max-w-2xl font-display text-[clamp(2.4rem,5.6vw,4rem)] font-semibold leading-[1.03] tracking-tight text-ink text-balance">
              {t("home.h1")}
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink/75 text-pretty">
              {t("home.lede")}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to={continueTo}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[16px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
              >
                {hasProgress ? t("home.dash.continue") : t("home.cta.learn")}
                <ArrowRight size={18} weight="bold" aria-hidden />
              </Link>
              <Link
                to="/agencies"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 px-6 py-3.5 text-[16px] font-semibold text-ink transition-colors hover:border-ink/55 hover:bg-white"
              >
                {t("home.cta.check")}
              </Link>
            </div>
            <p className="mt-6 text-[13px] leading-relaxed text-ink/55">{t("home.dash.privacy")}</p>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }}
          >
            <RouteMap />
          </motion.div>
        </div>
      </section>

      {/* Learner dashboard — real local progress, not a marketing panel */}
      <section className="mx-auto max-w-6xl px-5 pt-12 sm:px-8 lg:pt-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
              {t("home.dash.kicker")}
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.65rem,3vw,2.2rem)] font-semibold leading-tight tracking-tight text-ink text-balance">
              {t("home.dash.title")}
            </h2>
            <p className="mt-3 text-[16px] leading-relaxed text-ink/70 text-pretty">
              {t("home.dash.lede")}
            </p>
          </div>
          {hasProgress && (
            <button
              type="button"
              onClick={clearProgress}
              className="text-[13px] font-medium text-ink/50 underline decoration-ink/20 underline-offset-4 transition-colors hover:text-ink"
            >
              {t("home.dash.reset")}
            </button>
          )}
        </div>

        <div className="mt-7 grid gap-5 lg:grid-cols-[1.35fr_1fr]">
          <article className="rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <h3 className="font-display text-[19px] font-semibold text-ink">
                {t("home.dash.progressTitle")}
              </h3>
              <span className="font-mono text-[13px] text-ink/50">
                {readCount} / {total}
              </span>
            </div>

            <div className="mt-4 h-2 w-full overflow-hidden rounded-full bg-ink/10">
              <div
                className="h-full rounded-full bg-sage transition-[width] duration-500"
                style={{ width: `${percent}%` }}
              />
            </div>

            <dl className="mt-6 grid gap-4 sm:grid-cols-3">
              <div className="border-t border-ink/10 pt-3">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-ink/50">
                  {t("home.dash.lessonsRead")}
                </dt>
                <dd className="mt-1 font-display text-[24px] font-semibold leading-none text-ink">
                  {readCount}
                  <span className="ml-1 text-[14px] font-normal text-ink/45">/ {total}</span>
                </dd>
              </div>
              <div className="border-t border-ink/10 pt-3">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-ink/50">
                  {t("home.dash.quizBest")}
                </dt>
                <dd className="mt-1 font-display text-[24px] font-semibold leading-none text-ink">
                  {progress.quizBest === null ? (
                    <span className="text-[16px] font-normal text-ink/45">
                      {t("home.dash.notStarted")}
                    </span>
                  ) : (
                    <>
                      {progress.quizBest}
                      <span className="ml-1 text-[14px] font-normal text-ink/45">/ 10</span>
                    </>
                  )}
                </dd>
              </div>
              <div className="border-t border-ink/10 pt-3">
                <dt className="text-[12px] uppercase tracking-[0.16em] text-ink/50">
                  {t("home.dash.lastLesson")}
                </dt>
                <dd className="mt-1 text-[14px] font-medium leading-snug text-ink/80">
                  {lastLesson ? L(lastLesson.title) : t("home.dash.notStarted")}
                </dd>
              </div>
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to={continueTo}
                className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-[15px] font-semibold text-cream transition-colors hover:bg-[#1F545C]"
              >
                {lastLesson ? t("home.dash.continue") : t("home.cta.learn")}
                <ArrowRight size={16} weight="bold" aria-hidden />
              </Link>
              <Link
                to="/quiz"
                className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-5 py-2.5 text-[15px] font-semibold text-ink transition-colors hover:border-ink/45 hover:bg-cream"
              >
                <Question size={16} weight="bold" aria-hidden />
                {t("home.dash.takeQuiz")}
              </Link>
            </div>
          </article>

          <article className="flex flex-col justify-between rounded-2xl bg-ink p-6 text-cream sm:p-8">
            <div>
              <span className="inline-grid size-11 place-items-center rounded-xl bg-cream/10 text-[#E9C9A8]">
                <ChatCircleDots size={24} weight="fill" aria-hidden />
              </span>
              <h3 className="mt-5 font-display text-[22px] font-semibold leading-snug text-white">
                {t("home.dash.askTitle")}
              </h3>
              <p className="mt-3 text-[15px] leading-relaxed text-cream/80 text-pretty">
                {t("home.dash.askBody")}
              </p>
            </div>
            <div className="mt-6">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new Event("mengede:open-assistant"))}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-cream px-5 py-3 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                <Sparkle size={17} weight="fill" aria-hidden />
                {t("home.dash.askCta")}
              </button>
              <p className="mt-3 text-[12px] leading-relaxed text-cream/55">
                {t("home.dash.askPrivacy")}
              </p>
            </div>
          </article>
        </div>

        {readCount === total && progress.quizBest !== null && (
          <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-sage/40 bg-sage/10 px-4 py-2 text-[14px] font-medium text-[#2F5C54]">
            <CheckCircle size={17} weight="fill" aria-hidden />
            {t("home.dash.complete")}
          </p>
        )}
      </section>

      {/* Four routes — an index, not a grid of identical cards */}
      <section className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="max-w-2xl">
          <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
            <span aria-hidden className="h-px w-8 bg-gold" />
            {t("home.modules.kicker")}
          </p>
          <h2 className="mt-4 font-display text-[clamp(1.75rem,3.4vw,2.5rem)] font-semibold leading-tight tracking-tight text-ink text-balance">
            {t("home.modules.title")}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-ink/75 text-pretty">{t("home.modules.lede")}</p>
        </div>

        <div className="mt-9 border-y border-ink/12">
          {MODULES.map((mod) => {
            const Icon = mod.icon;
            return (
              <Link
                key={mod.to}
                to={mod.to}
                className="group grid gap-4 border-b border-ink/10 px-1 py-5 transition-colors last:border-b-0 hover:bg-white/60 sm:grid-cols-[64px_minmax(0,1fr)_180px] sm:items-center sm:gap-6 sm:px-4"
              >
                <span className="flex items-center gap-3 sm:block">
                  <span className="font-mono text-[13px] tracking-[0.2em] text-ink/40">{mod.number}</span>
                  <span className={`mt-0 grid size-9 place-items-center rounded-lg sm:mt-2 ${mod.plate}`}>
                    <Icon size={18} weight="duotone" aria-hidden />
                  </span>
                </span>
                <span>
                  <span className="block font-display text-[20px] font-semibold leading-snug text-ink">
                    {t(`home.card.${mod.key}.title`)}
                  </span>
                  <span className="mt-1 block max-w-2xl text-[15px] leading-relaxed text-ink/70">
                    {t(`home.card.${mod.key}.body`)}
                  </span>
                </span>
                <span className="inline-flex items-center gap-2 text-[14px] font-semibold text-sage transition-colors group-hover:text-ink sm:justify-self-end">
                  {t("common.learnMore")}
                  <ArrowRight
                    size={15}
                    weight="bold"
                    aria-hidden
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Three promises — plain language, no badges or plan gates */}
      <section className="border-y border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
            {t("home.protect.kicker")}
          </p>
          <h2 className="mt-3 font-display text-[clamp(1.5rem,2.6vw,2rem)] font-semibold tracking-tight text-ink">
            {t("home.protect.title")}
          </h2>
          <div className="mt-9 grid gap-8 sm:grid-cols-3 sm:gap-6">
            {PROTECT.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="border-t-2 border-ink/10 pt-6 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0"
                >
                  <Icon size={24} weight="duotone" aria-hidden className="text-sage" />
                  <h3 className="mt-4 font-display text-[18px] font-semibold text-ink">{t(item.title)}</h3>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/75">{t(item.body)}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing safety note */}
      <section className="mx-auto max-w-6xl px-5 pt-14 sm:px-8">
        <div className="flex flex-col gap-5 rounded-2xl border border-[#D69A68]/45 bg-[#FBF1E6] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-[20px] font-semibold text-[#6B4423]">
              {t("home.safety.title")}
            </h2>
            <p className="mt-2 text-[16px] leading-relaxed text-[#5C3A1D]">{t("home.safety.body")}</p>
          </div>
          <Link
            to="/support"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
          >
            {t("home.safety.cta")}
            <ArrowUpRight size={16} weight="bold" aria-hidden />
          </Link>
        </div>
      </section>
    </>
  );
}
