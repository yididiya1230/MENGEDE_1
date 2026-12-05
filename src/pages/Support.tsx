import { motion, useReducedMotion } from "framer-motion";
import { Info, Lifebuoy, MapPin, Phone, SealCheck, ShieldWarning } from "@phosphor-icons/react";
import { supportResources } from "../data/directory";
import { useLang } from "../i18n";

export default function Support() {
  const { t, L } = useLang();
  const reduce = useReducedMotion();

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <header className="max-w-3xl">
        <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {t("nav.support")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-ink text-balance">
          {t("support.title")}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/75 text-pretty">{t("support.sub")}</p>
      </header>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-ink/15 bg-white p-4">
        <Info size={20} weight="duotone" aria-hidden className="mt-0.5 shrink-0 text-sage" />
        <p className="text-[15px] leading-relaxed text-ink/70">{t("support.disclaimer")}</p>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {supportResources.map((resource) => (
          <motion.article
            key={resource.id}
            whileHover={reduce ? undefined : { y: -4 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
            className={`rounded-2xl border bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] ${
              resource.verified ? "border-ink/12" : "border-[#D69A68]/55 border-dashed"
            }`}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-start gap-3">
                <span
                  className={`grid size-10 shrink-0 place-items-center rounded-xl ${
                    resource.verified ? "bg-sage/12 text-sage" : "bg-[#FBF1E6] text-[#A2622F]"
                  }`}
                >
                  <Lifebuoy size={20} weight="duotone" aria-hidden />
                </span>
                <h2 className="font-display text-[19px] font-semibold leading-snug text-ink">{resource.name}</h2>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {resource.verified ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-sage/40 bg-sage/15 px-3 py-1 text-[13px] font-semibold text-[#2F5C54]">
                  <SealCheck size={14} weight="bold" aria-hidden />
                  {t("support.verified")}
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D69A68]/60 bg-[#FBF1E6] px-3 py-1 text-[13px] font-semibold text-[#8A5126]">
                  <ShieldWarning size={14} weight="bold" aria-hidden />
                  {t("support.unverified")}
                </span>
              )}
              <span className="rounded-full bg-cream px-3 py-1 text-[13px] font-medium text-ink/70">
                {L(resource.assistanceType)}
              </span>
            </div>

            <p className="mt-4 text-[16px] leading-relaxed text-ink/80">{L(resource.service)}</p>

            <dl className="mt-5 space-y-2.5 border-t border-ink/10 pt-4 text-[15px]">
              <div className="flex gap-3">
                <dt className="flex w-28 shrink-0 items-center gap-1.5 text-ink/60">
                  <Phone size={15} weight="duotone" aria-hidden />
                  {t("support.contact")}
                </dt>
                <dd className="text-ink/85">
                  {resource.phone ? (
                    <a
                      href={`tel:${resource.phone}`}
                      className="font-medium text-ink underline decoration-sage decoration-2 underline-offset-4 hover:text-sage"
                    >
                      {resource.phoneDisplay}
                    </a>
                  ) : (
                    <span className="text-ink/55">{t("support.unverifiedNote")}</span>
                  )}
                </dd>
              </div>
              <div className="flex gap-3">
                <dt className="flex w-28 shrink-0 items-center gap-1.5 text-ink/60">
                  <MapPin size={15} weight="duotone" aria-hidden />
                  {t("support.location")}
                </dt>
                <dd className="text-ink/85">{L(resource.location)}</dd>
              </div>
              <div className="flex gap-3">
                <dt className="w-28 shrink-0 text-ink/60">{t("common.source")}</dt>
                <dd className="text-ink/85">{resource.source}</dd>
              </div>
              {resource.verified && (
                <div className="flex gap-3">
                  <dt className="w-28 shrink-0 text-ink/60">{t("support.verifiedOn")}</dt>
                  <dd className="text-ink/85">{resource.verificationDate}</dd>
                </div>
              )}
            </dl>
          </motion.article>
        ))}
      </div>
    </div>
  );
}