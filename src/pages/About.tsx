import { Link } from "react-router-dom";
import { ArrowRight, Info, Users } from "@phosphor-icons/react";
import { useLang } from "../i18n";

const LIMITS = ["about.limit.1", "about.limit.2", "about.limit.3"];

function FieldNote() {
  const { t } = useLang();
  return (
    <figure className="lg:sticky lg:top-24">
      <div className="relative overflow-hidden rounded-2xl border border-ink/12 bg-[#FBF7EF] p-6 shadow-[0_18px_50px_-38px_rgba(23,63,70,0.6)] sm:p-8">
        <div className="flex items-center justify-between border-b border-ink/10 pb-3">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-ink/45">Field note 001</span>
          <span className="size-2 rounded-full bg-gold" aria-hidden />
        </div>

        <svg
          aria-hidden
          viewBox="0 0 360 250"
          className="mt-6 w-full"
          fill="none"
        >
          <g stroke="#173F46" strokeLinecap="round">
            <path d="M42 210 V 72 C 42 56, 54 44, 70 44 H 300 V 210" strokeWidth="1.4" opacity="0.35" />
            <path d="M42 210 H 318" strokeWidth="1.4" opacity="0.35" />
            <path d="M88 210 V 120 H 250 V 210" strokeWidth="2.2" opacity="0.7" />
            <path d="M110 150 H 228" strokeWidth="1.4" opacity="0.4" />
            <path d="M110 168 H 204" strokeWidth="1.4" opacity="0.4" />
            <path d="M110 186 H 220" strokeWidth="1.4" opacity="0.4" />
            <path d="M268 210 V 92 H 292 V 210" strokeWidth="1.8" opacity="0.55" />
            <path d="M252 92 H 306" strokeWidth="1.8" opacity="0.55" />
          </g>
          <g fill="#D69A68">
            <circle cx="70" cy="44" r="5" />
            <circle cx="300" cy="44" r="5" />
          </g>
          <g fill="#5D8C83">
            <circle cx="268" cy="122" r="4" />
            <circle cx="268" cy="146" r="4" />
            <circle cx="268" cy="170" r="4" />
          </g>
        </svg>

        <p className="mt-4 font-display text-[20px] leading-snug text-ink">
          “A real offer does not hide its terms.”
        </p>
        <p className="mt-2 text-[14px] leading-relaxed text-ink/60">
          A line from the lessons, written for this prototype.
        </p>
      </div>
      <figcaption className="mt-3 text-[13px] text-ink/55">{t("common.sampleData")}</figcaption>
    </figure>
  );
}

export default function About() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <div className="grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:gap-16">
        <div>
          <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
            <span aria-hidden className="h-px w-8 bg-gold" />
            {t("nav.about")}
          </p>
          <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.06] tracking-tight text-ink text-balance">
            {t("about.title")}
          </h1>
          <p className="mt-5 text-[18px] leading-relaxed text-ink/80 text-pretty">{t("about.lede")}</p>
          <p className="mt-5 text-[16px] leading-[1.8] text-ink/75 text-pretty">{t("about.p1")}</p>
        </div>

        <FieldNote />
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-2">
        <section className="rounded-2xl border border-ink/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-sage/12 text-sage">
              <Users size={19} weight="duotone" aria-hidden />
            </span>
            <h2 className="font-display text-[19px] font-semibold text-ink">{t("about.audience.title")}</h2>
          </div>
          <p className="mt-4 text-[16px] leading-relaxed text-ink/80">{t("about.audience.body")}</p>
        </section>

        <section className="rounded-2xl border border-ink/12 bg-white p-6 sm:p-8">
          <div className="flex items-center gap-2.5">
            <span className="grid size-9 place-items-center rounded-lg bg-[#FBF1E6] text-[#A2622F]">
              <Info size={19} weight="duotone" aria-hidden />
            </span>
            <h2 className="font-display text-[19px] font-semibold text-ink">{t("about.limits.title")}</h2>
          </div>
          <ul className="mt-4 space-y-3">
            {LIMITS.map((key) => (
              <li key={key} className="flex gap-3 text-[16px] leading-relaxed text-ink/80">
                <span aria-hidden className="mt-2 size-1.5 shrink-0 rounded-full bg-gold" />
                {t(key)}
              </li>
            ))}
          </ul>
        </section>
      </div>

      <div className="mt-10 flex flex-wrap items-center gap-4 rounded-2xl bg-ink p-6 text-cream sm:p-8">
        <p className="min-w-[240px] flex-1 text-[16px] leading-relaxed text-cream/85">{t("learn.disclaimer")}</p>
        <Link
          to="/learn"
          className="inline-flex items-center gap-2 rounded-full bg-cream px-5 py-3 text-[15px] font-semibold text-ink transition-transform hover:-translate-y-0.5"
        >
          {t("home.cta.learn")}
          <ArrowRight size={16} weight="bold" aria-hidden />
        </Link>
      </div>
    </div>
  );
}