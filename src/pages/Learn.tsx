import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, CaretRight, CheckCircle, Clock, DotOutline, Warning } from "@phosphor-icons/react";
import { lessons, getLesson } from "../data/lessons";
import { useLang } from "../i18n";
import { markLessonRead, useProgress } from "../lib/progress";

export default function Learn() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const [params, setParams] = useSearchParams();
  const active = getLesson(params.get("lesson")) ?? lessons[0];
  const ActiveIcon = active.icon;
  const progress = useProgress();
  const read = new Set(progress.lessons);

  useEffect(() => {
    markLessonRead(active.id);
  }, [active.id]);

  return (
    <>
      <section className="relative isolate overflow-hidden border-b border-ink/10 bg-ink">
        <svg
          aria-hidden
          className="absolute inset-0 -z-10 size-full opacity-[0.18]"
          viewBox="0 0 1200 360"
          preserveAspectRatio="xMidYMid slice"
        >
          <g fill="none" stroke="#F3EDE2" strokeWidth="1.5">
            <path d="M-20 300 C 180 300, 210 120, 410 150 S 700 320, 880 210 S 1100 60, 1240 110" />
            <path d="M-20 335 C 180 335, 230 165, 425 195 S 710 350, 900 245 S 1110 100, 1240 145" strokeDasharray="6 10" />
            {[110, 310, 520, 740, 970, 1160].map((x, i) => (
              <circle key={x} cx={x} cy={[275, 175, 180, 285, 230, 118][i]} r="5" fill="#D69A68" stroke="none" />
            ))}
          </g>
        </svg>
        <div className="mx-auto max-w-6xl px-5 py-18 sm:px-8 lg:py-24">
          <p className="text-[13px] font-medium uppercase tracking-[0.22em] text-[#E9C9A8]">{t("learn.index")}</p>
          <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-white text-balance">
            {t("learn.title")}
          </h1>
          <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-white/80 text-pretty">{t("learn.sub")}</p>
          <p className="mt-6 inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[13px] text-white/75">
            <CheckCircle size={15} weight="fill" aria-hidden className="text-[#E9C9A8]" />
            {read.size} / {lessons.length} {t("learn.readCount")}
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,320px)_minmax(0,1fr)] lg:gap-14">
          {/* Lesson index */}
          <div>
            <h2 className="text-[13px] font-medium uppercase tracking-[0.22em] text-sage">{t("learn.choose")}</h2>
            <ul className="mt-4 flex gap-3 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
              {lessons.map((lesson, index) => {
                const Icon = lesson.icon;
                const isActive = lesson.id === active.id;
                return (
                  <li key={lesson.id} className="shrink-0 lg:shrink">
                    <button
                      type="button"
                      onClick={() => setParams({ lesson: lesson.id })}
                      aria-pressed={isActive}
                      className={`flex w-[260px] items-start gap-3 rounded-xl border p-4 text-left transition-colors lg:w-full ${
                        isActive
                          ? "border-ink/30 bg-white shadow-[0_10px_30px_-22px_rgba(23,63,70,0.7)]"
                          : "border-ink/12 bg-white/50 hover:border-ink/25 hover:bg-white"
                      }`}
                    >
                      <span
                        className={`grid size-9 shrink-0 place-items-center rounded-lg ${
                          isActive ? "bg-ink text-cream" : "bg-sage/12 text-sage"
                        }`}
                      >
                        <Icon size={18} weight="duotone" aria-hidden />
                      </span>
                      <span className="min-w-0">
                        <span className="flex items-center gap-1.5 font-mono text-[13px] text-ink/45">
                          {String(index + 1).padStart(2, "0")}
                          {read.has(lesson.id) && (
                            <CheckCircle
                              size={14}
                              weight="fill"
                              aria-hidden
                              className="text-sage"
                            />
                          )}
                        </span>
                        <span className="mt-0.5 block text-[16px] font-semibold leading-snug text-ink">
                          {L(lesson.title)}
                        </span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
            <p className="mt-5 hidden text-[13px] leading-relaxed text-ink/60 lg:block">{t("learn.disclaimer")}</p>
          </div>

          {/* Lesson detail */}
          <AnimatePresence mode="wait" initial={false}>
            <motion.article
              key={active.id}
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] as const }}
              className="rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] sm:p-9"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="grid size-11 place-items-center rounded-xl bg-sage/12 text-sage">
                  <ActiveIcon size={22} weight="duotone" aria-hidden />
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-cream px-3 py-1 text-[13px] font-medium text-ink/70">
                  <Clock size={14} weight="bold" aria-hidden />
                  {t("learn.minutes")}
                </span>
              </div>

              <h2 className="mt-5 font-display text-[clamp(1.6rem,3vw,2.25rem)] font-semibold leading-tight tracking-tight text-ink text-balance">
                {L(active.title)}
              </h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-ink/80 text-pretty">{L(active.explanation)}</p>

              <div className="mt-8">
                <h3 className="font-display text-[17px] font-semibold text-ink">{t("learn.keyPoints")}</h3>
                <ul className="mt-4 space-y-3">
                  {active.keyPoints.map((point, index) => (
                    <li key={index} className="flex gap-3">
                      <DotOutline size={22} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-sage" />
                      <span className="text-[16px] leading-relaxed text-ink/80">{L(point)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 rounded-xl border border-[#D69A68]/40 bg-[#FBF1E6] p-5">
                <div className="flex items-center gap-2">
                  <Warning size={18} weight="duotone" aria-hidden className="text-[#A2622F]" />
                  <h3 className="font-display text-[15px] font-semibold text-[#8A5126]">{t("learn.example")}</h3>
                  <span className="ml-auto text-[13px] text-[#8A5126]/80">{t("learn.exampleNote")}</span>
                </div>
                <p className="mt-3 text-[16px] leading-relaxed text-[#5C3A1D]">{L(active.example)}</p>
              </div>

              <div className="mt-5 rounded-xl bg-ink p-5 text-cream">
                <h3 className="font-display text-[15px] font-semibold text-[#E9C9A8]">{t("learn.reminder")}</h3>
                <p className="mt-2 text-[16px] leading-relaxed text-cream/90">{L(active.reminder)}</p>
              </div>

              <div className="mt-8 border-t border-ink/10 pt-6">
                <h3 className="text-[13px] font-medium uppercase tracking-[0.2em] text-sage">
                  {t("learn.related")}
                </h3>
                <div className="mt-3 flex flex-wrap gap-3">
                  {active.relatedIds.map((id) => {
                    const related = getLesson(id);
                    if (!related) return null;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setParams({ lesson: id })}
                        className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-cream px-4 py-2 text-[15px] font-medium text-ink transition-colors hover:border-ink/35 hover:bg-white"
                      >
                        {L(related.title)}
                        <CaretRight size={14} weight="bold" aria-hidden />
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        <div className="mt-12 flex flex-wrap items-center gap-4 rounded-2xl border border-ink/12 bg-cream-deep/60 p-6">
          <p className="min-w-[240px] flex-1 text-[15px] leading-relaxed text-ink/75">{t("learn.disclaimer")}</p>
          <Link
            to="/quiz"
            className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
          >
            {t("nav.quiz")}
            <ArrowRight size={16} weight="bold" aria-hidden />
          </Link>
        </div>
      </div>
    </>
  );
}