import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Check, CheckCircle, X } from "@phosphor-icons/react";
import { Link } from "react-router-dom";
import { QUIZ_LENGTH, quizQuestions } from "../data/quiz";
import { getLesson } from "../data/lessons";
import { useLang } from "../i18n";
import { recordQuizScore } from "../lib/progress";

const LETTERS = ["A", "B", "C", "D"];

export default function Quiz() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(() => Array(QUIZ_LENGTH).fill(null));
  const [finished, setFinished] = useState(false);

  const question = quizQuestions[index];
  const selected = answers[index];
  const answered = selected !== null;
  const progress = finished ? 1 : (index + (answered ? 1 : 0)) / QUIZ_LENGTH;

  const score = useMemo(
    () => answers.filter((answer, i) => answer === quizQuestions[i].correctIndex).length,
    [answers],
  );

  useEffect(() => {
    if (finished) recordQuizScore(score);
  }, [finished, score]);

  const recommended = useMemo(() => {
    const ids = new Set<string>();
    quizQuestions.forEach((item, i) => {
      if (answers[i] !== item.correctIndex) ids.add(item.lessonId);
    });
    return Array.from(ids)
      .map((id) => getLesson(id))
      .filter((lesson): lesson is NonNullable<typeof lesson> => Boolean(lesson));
  }, [answers]);

  function choose(choiceIndex: number) {
    if (answered) return;
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = choiceIndex;
      return next;
    });
  }

  function advance() {
    if (index + 1 >= QUIZ_LENGTH) {
      setFinished(true);
      return;
    }
    setIndex((prev) => prev + 1);
  }

  function restart() {
    setAnswers(Array(QUIZ_LENGTH).fill(null));
    setIndex(0);
    setFinished(false);
  }

  const resultCopy = score >= 8 ? "quiz.result.high" : score >= 5 ? "quiz.result.mid" : "quiz.result.low";

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
      <header>
        <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {t("nav.quiz")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-ink text-balance">
          {t("quiz.title")}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/75 text-pretty">{t("quiz.sub")}</p>
      </header>

      {/* Progress */}
      <div className="mt-8">
        <div className="flex items-center justify-between text-[13px] font-medium uppercase tracking-[0.16em] text-ink/60">
          <span>
            {t("quiz.questionLabel")} {finished ? QUIZ_LENGTH : index + 1} / {QUIZ_LENGTH}
          </span>
          <span>
            {score} / {QUIZ_LENGTH}
          </span>
        </div>
        <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-ink/10">
          <motion.div
            className="h-full origin-left rounded-full bg-sage"
            initial={false}
            animate={{ scaleX: progress }}
            transition={{ duration: reduce ? 0 : 0.45, ease: [0.22, 1, 0.36, 1] as const }}
            style={{ transformOrigin: "left" }}
          />
        </div>
      </div>

      <AnimatePresence mode="wait" initial={false}>
        {!finished ? (
          <motion.section
            key={question.id}
            initial={reduce ? false : { opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={reduce ? undefined : { opacity: 0, x: -24 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-6 rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] sm:p-8"
          >
            <h2 className="font-display text-[clamp(1.35rem,2.4vw,1.65rem)] font-semibold leading-snug text-ink text-balance">
              {L(question.question)}
            </h2>

            <div className="mt-6 space-y-3">
              {question.choices.map((choice, choiceIndex) => {
                const isCorrect = choiceIndex === question.correctIndex;
                const isSelected = selected === choiceIndex;
                let tone = "border-ink/15 bg-cream/40 hover:border-ink/35 hover:bg-white";
                if (answered && isCorrect) tone = "border-sage/60 bg-sage/12";
                else if (answered && isSelected) tone = "border-[#C2703C]/60 bg-[#FBF1E6]";
                return (
                  <button
                    key={choiceIndex}
                    type="button"
                    onClick={() => choose(choiceIndex)}
                    disabled={answered}
                    aria-pressed={isSelected}
                    className={`flex w-full items-start gap-3 rounded-xl border p-4 text-left transition-colors disabled:cursor-default ${tone}`}
                  >
                    <span className="mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border border-ink/20 bg-white font-mono text-[13px] font-semibold text-ink/70">
                      {answered && isCorrect ? (
                        <Check size={14} weight="bold" aria-hidden />
                      ) : answered && isSelected ? (
                        <X size={14} weight="bold" aria-hidden />
                      ) : (
                        LETTERS[choiceIndex]
                      )}
                    </span>
                    <span className="text-[16px] leading-relaxed text-ink/85">{L(choice)}</span>
                  </button>
                );
              })}
            </div>

            <AnimatePresence initial={false}>
              {answered && (
                <motion.div
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
                  className={`mt-6 rounded-xl border p-5 ${
                    selected === question.correctIndex
                      ? "border-sage/45 bg-sage/10"
                      : "border-[#D69A68]/50 bg-[#FBF1E6]"
                  }`}
                >
                  <p
                    className={`font-display text-[15px] font-semibold ${
                      selected === question.correctIndex ? "text-[#2F5C54]" : "text-[#8A5126]"
                    }`}
                  >
                    {selected === question.correctIndex ? t("quiz.correct") : t("quiz.incorrect")}
                  </p>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/80">{L(question.explanation)}</p>
                  <button
                    type="button"
                    onClick={advance}
                    className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-cream transition-transform hover:-translate-y-0.5"
                  >
                    {index + 1 >= QUIZ_LENGTH ? t("quiz.finish") : t("quiz.next")}
                    <ArrowRight size={16} weight="bold" aria-hidden />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.section>
        ) : (
          <motion.section
            key="result"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] as const }}
            className="mt-6 rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] sm:p-8"
          >
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full bg-sage/15 text-[#2F5C54]">
                <CheckCircle size={26} weight="duotone" aria-hidden />
              </span>
              <div>
                <p className="text-[13px] font-medium uppercase tracking-[0.18em] text-ink/55">{t("quiz.score")}</p>
                <p className="font-display text-[30px] font-semibold leading-none text-ink">
                  {score} / {QUIZ_LENGTH}
                </p>
              </div>
            </div>

            <p className="mt-5 text-[17px] leading-relaxed text-ink/80 text-pretty">{t(resultCopy)}</p>

            <div className="mt-7 border-t border-ink/10 pt-6">
              <h2 className="text-[13px] font-medium uppercase tracking-[0.2em] text-sage">
                {t("quiz.recommend")}
              </h2>
              {recommended.length === 0 ? (
                <p className="mt-3 text-[16px] text-ink/70">{t("quiz.noMisses")}</p>
              ) : (
                <ul className="mt-3 space-y-2.5">
                  {recommended.map((lesson) => {
                    const Icon = lesson.icon;
                    return (
                      <li key={lesson.id}>
                        <Link
                          to={`/learn?lesson=${lesson.id}`}
                          className="flex items-center gap-3 rounded-xl border border-ink/12 bg-cream/50 p-3.5 transition-colors hover:border-ink/30 hover:bg-white"
                        >
                          <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-white text-sage">
                            <Icon size={18} weight="duotone" aria-hidden />
                          </span>
                          <span className="flex-1 text-[16px] font-medium text-ink">{L(lesson.title)}</span>
                          <ArrowRight size={16} weight="bold" aria-hidden className="text-ink/45" />
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            <button
              type="button"
              onClick={restart}
              className="mt-7 inline-flex items-center gap-2 rounded-full border border-ink/25 px-5 py-3 text-[15px] font-semibold text-ink transition-colors hover:bg-ink/5"
            >
              {t("quiz.restart")}
            </button>
          </motion.section>
        )}
      </AnimatePresence>

      <p className="mt-8 text-[13px] leading-relaxed text-ink/60">{t("footer.disclaimer")}</p>
    </div>
  );
}