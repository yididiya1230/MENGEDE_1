import { useMemo, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Buildings,
  MagnifyingGlass,
  MapPin,
  SealCheck,
  ShieldWarning,
  Sparkle,
  WarningCircle,
  X,
} from "@phosphor-icons/react";
import { agencies, type Agency } from "../data/directory";
import { useLang } from "../i18n";
import AgencyAiCheck from "../components/AgencyAiCheck";

type Chip = "LISTED" | "OFFICIAL WARNING" | "NOT FOUND";

const CHIP_STYLES: Record<Chip, string> = {
  LISTED: "border-sage/40 bg-sage/15 text-[#2F5C54]",
  "OFFICIAL WARNING": "border-[#D69A68]/60 bg-[#FBF1E6] text-[#8A5126]",
  "NOT FOUND": "border-ink/25 bg-white text-ink/70",
};

function StatusChip({ status, label }: { status: Chip; label: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[13px] font-semibold ${CHIP_STYLES[status]}`}
    >
      {status === "LISTED" && <SealCheck size={14} weight="bold" aria-hidden />}
      {status === "OFFICIAL WARNING" && <ShieldWarning size={14} weight="bold" aria-hidden />}
      {status === "NOT FOUND" && <WarningCircle size={14} weight="bold" aria-hidden />}
      {label}
    </span>
  );
}

function AgencyCard({ agency }: { agency: Agency }) {
  const { t, L } = useLang();
  const reduce = useReducedMotion();
  const status: Chip = agency.status === "LISTED" ? "LISTED" : "OFFICIAL WARNING";
  const label = status === "LISTED" ? t("agency.status.listed") : t("agency.status.warning");

  return (
    <motion.article
      layout={!reduce}
      whileHover={reduce ? undefined : { y: -4 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
      className="rounded-2xl border border-ink/12 bg-white p-6 shadow-[0_1px_2px_rgba(23,63,70,0.05)] hover:border-ink/25 hover:shadow-[0_18px_40px_-26px_rgba(23,63,70,0.55)]"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-ink/8 text-ink">
            <Buildings size={20} weight="duotone" aria-hidden />
          </span>
          <h3 className="font-display text-[19px] font-semibold leading-snug text-ink">{agency.name}</h3>
        </div>
      </div>

      <div className="mt-4">
        <StatusChip status={status} label={label} />
      </div>

      <dl className="mt-5 space-y-2 text-[15px]">
        <div className="flex gap-2">
          <dt className="w-28 shrink-0 text-ink/60">{t("agency.city")}</dt>
          <dd className="text-ink/85">{agency.city}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-28 shrink-0 text-ink/60">{t("agency.destination")}</dt>
          <dd className="text-ink/85">{agency.destination}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-28 shrink-0 text-ink/60">{t("common.source")}</dt>
          <dd className="text-ink/85">{agency.source}</dd>
        </div>
        <div className="flex gap-2">
          <dt className="w-28 shrink-0 text-ink/60">{t("agency.updated")}</dt>
          <dd className="text-ink/85">{L({ en: agency.lastUpdated, am: agency.lastUpdated, om: agency.lastUpdated })}</dd>
        </div>
      </dl>
    </motion.article>
  );
}

export default function AgencyCheck() {
  const { t } = useLang();
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState<"directory" | "ai">("directory");

  const term = query.trim().toLowerCase();
  const results = useMemo(() => {
    if (!term) return agencies;
    return agencies.filter(
      (agency) =>
        agency.name.toLowerCase().includes(term) ||
        agency.city.toLowerCase().includes(term) ||
        agency.destination.toLowerCase().includes(term),
    );
  }, [term]);

  const showNotFound = term.length > 0 && results.length === 0;

  return (
    <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 lg:py-20">
      <header className="max-w-3xl">
        <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {t("nav.agency")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-ink text-balance">
          {t("agency.title")}
        </h1>
        <p className="mt-4 text-[17px] leading-relaxed text-ink/75 text-pretty">{t("agency.sub")}</p>
      </header>

      <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#D69A68]/45 bg-[#FBF1E6] p-4">
        <ShieldWarning size={20} weight="duotone" aria-hidden className="mt-0.5 shrink-0 text-[#A2622F]" />
        <p className="text-[15px] leading-relaxed text-[#6B4423]">{t("agency.disclaimer")}</p>
      </div>

      <div
        role="group"
        aria-label={t("agency.tabs.label")}
        className="mt-8 inline-flex flex-wrap gap-1.5 rounded-full border border-ink/12 bg-white p-1.5"
      >
        <button
          type="button"
          aria-pressed={tab === "directory"}
          onClick={() => setTab("directory")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
            tab === "directory"
              ? "bg-ink text-cream"
              : "text-ink/70 hover:bg-ink/5 hover:text-ink"
          }`}
        >
          <Buildings size={16} weight="duotone" aria-hidden />
          {t("agency.tab.directory")}
        </button>
        <button
          type="button"
          aria-pressed={tab === "ai"}
          onClick={() => setTab("ai")}
          className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${
            tab === "ai"
              ? "bg-ink text-cream"
              : "text-ink/70 hover:bg-ink/5 hover:text-ink"
          }`}
        >
          <Sparkle size={16} weight="duotone" aria-hidden />
          {t("agency.tab.ai")}
        </button>
      </div>

      {tab === "ai" ? (
        <AgencyAiCheck onOpenDirectory={() => setTab("directory")} />
      ) : (
        <>
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-end"
      >
        <div className="flex-1">
          <label htmlFor="agency-search" className="block text-[13px] font-medium uppercase tracking-[0.18em] text-ink/65">
            {t("agency.placeholder")}
          </label>
          <div className="mt-2 flex items-center gap-2 rounded-xl border border-ink/20 bg-white px-3 focus-within:border-ink/45">
            <MagnifyingGlass size={18} weight="bold" aria-hidden className="text-ink/45" />
            <input
              id="agency-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t("agency.placeholder")}
              autoComplete="off"
              className="w-full bg-transparent py-3 text-[16px] text-ink placeholder:text-ink/40 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                className="grid size-8 shrink-0 place-items-center rounded-full text-ink/50 hover:bg-ink/5 hover:text-ink"
              >
                <span className="sr-only">{t("agency.clear")}</span>
                <X size={16} weight="bold" aria-hidden />
              </button>
            )}
          </div>
        </div>
        <button
          type="submit"
          className="inline-flex h-[50px] items-center justify-center gap-2 rounded-xl bg-ink px-6 text-[15px] font-semibold text-cream transition-colors hover:bg-[#1F545C]"
        >
          <MagnifyingGlass size={16} weight="bold" aria-hidden />
          {t("agency.search")}
        </button>
      </form>

      <div className="mt-6 flex flex-wrap items-baseline justify-between gap-3">
        <p className="text-[14px] text-ink/60">
          <span className="font-semibold text-ink/85">{results.length}</span> {t("agency.count")}
        </p>
        {query && (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="text-[14px] font-medium text-sage underline-offset-4 hover:underline"
          >
            {t("agency.showAll")}
          </button>
        )}
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {results.map((agency) => (
          <AgencyCard key={agency.id} agency={agency} />
        ))}

        {showNotFound && (
          <motion.article
            initial={{ opacity: 1, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] as const }}
            className="rounded-2xl border border-dashed border-ink/30 bg-white/60 p-6 md:col-span-2"
          >
            <StatusChip status="NOT FOUND" label={t("agency.status.notfound")} />
            <h2 className="mt-4 font-display text-[20px] font-semibold text-ink">{t("agency.noResult.title")}</h2>
            <p className="mt-2 max-w-2xl text-[16px] leading-relaxed text-ink/75">{t("agency.noResult.body")}</p>
            <p className="mt-4 inline-flex items-center gap-2 text-[14px] text-ink/60">
              <MapPin size={16} weight="duotone" aria-hidden />
              “{query}”
            </p>
          </motion.article>
        )}
      </div>

      <section className="mt-14 rounded-2xl border border-ink/12 bg-white p-6 sm:p-8">
        <h2 className="font-display text-[20px] font-semibold text-ink">{t("agency.legend.title")}</h2>
        <dl className="mt-5 grid gap-5 sm:grid-cols-3">
          <div>
            <dt>
              <StatusChip status="LISTED" label={t("agency.status.listed")} />
            </dt>
            <dd className="mt-2.5 text-[15px] leading-relaxed text-ink/70">{t("agency.legend.listed")}</dd>
          </div>
          <div>
            <dt>
              <StatusChip status="OFFICIAL WARNING" label={t("agency.status.warning")} />
            </dt>
            <dd className="mt-2.5 text-[15px] leading-relaxed text-ink/70">{t("agency.legend.warning")}</dd>
          </div>
          <div>
            <dt>
              <StatusChip status="NOT FOUND" label={t("agency.status.notfound")} />
            </dt>
            <dd className="mt-2.5 text-[15px] leading-relaxed text-ink/70">{t("agency.legend.notfound")}</dd>
          </div>
        </dl>
      </section>
        </>
      )}
    </div>
  );
}