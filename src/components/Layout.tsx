import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { List, X } from "@phosphor-icons/react";
import { LANGS, useLang, type Lang } from "../i18n";

const PRIMARY_NAV = [
  { to: "/", key: "nav.home" },
  { to: "/learn", key: "nav.learn" },
  { to: "/agencies", key: "nav.agency" },
  { to: "/quiz", key: "nav.quiz" },
  { to: "/support", key: "nav.support" },
];

const SECONDARY_NAV = [
  { to: "/about", key: "nav.about" },
  { to: "/privacy", key: "nav.privacy" },
];

function LanguageSwitch({ compact = false }: { compact?: boolean }) {
  const { lang, setLang, t } = useLang();
  return (
    <div
      role="group"
      aria-label={t("common.language")}
      className="flex items-center gap-1 rounded-full border border-ink/15 bg-white/70 p-1"
    >
      {LANGS.map((option) => {
        const active = option.id === lang;
        return (
          <button
            key={option.id}
            type="button"
            onClick={() => setLang(option.id as Lang)}
            aria-pressed={active}
            className={`rounded-full px-2.5 py-1 text-[13px] font-medium transition-colors ${
              active ? "bg-ink text-cream" : "text-ink/70 hover:bg-ink/5 hover:text-ink"
            }`}
          >
            {compact ? option.short : option.label}
          </button>
        );
      })}
    </div>
  );
}

function NavItems({ onNavigate }: { onNavigate?: () => void }) {
  const { t } = useLang();
  return (
    <>
      {PRIMARY_NAV.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end={item.to === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `rounded-full px-3 py-2 text-[15px] transition-colors ${
              isActive ? "bg-ink/8 text-ink font-semibold" : "text-ink/75 hover:bg-ink/5 hover:text-ink"
            }`
          }
        >
          {t(item.key)}
        </NavLink>
      ))}
    </>
  );
}

export default function Layout({ children }: { children: ReactNode }) {
  const { t } = useLang();
  const { pathname } = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    setMenuOpen(false);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col bg-cream text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-ink focus:px-4 focus:py-2 focus:text-cream"
      >
        {t("common.skip")}
      </a>

      <header className="sticky top-0 z-40 border-b border-ink/10 bg-cream/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center gap-3 px-5 sm:px-8">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Mengede — home">
            <span className="grid size-9 place-items-center rounded-xl bg-ink font-display text-lg leading-none text-cream">
              መ
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display text-[19px] font-semibold tracking-tight text-ink">Mengede</span>
              <span className="text-[13px] tracking-[0.2em] text-sage">መንገዴ</span>
            </span>
          </Link>

          <nav className="ml-6 hidden items-center gap-0.5 lg:flex" aria-label="Primary">
            <NavItems />
          </nav>

          <div className="ml-auto flex items-center gap-2">
            <LanguageSwitch compact />
            <button
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="grid size-10 place-items-center rounded-full border border-ink/15 bg-white/70 text-ink lg:hidden"
            >
              <span className="sr-only">{t("common.menu")}</span>
              {menuOpen ? <X size={20} weight="bold" /> : <List size={20} weight="bold" />}
            </button>
          </div>
        </div>

        {pathname === "/" && (
          <div className="hidden border-t border-ink/10 bg-cream-deep/70 px-5 py-1.5 text-center text-[13px] tracking-[0.12em] text-ink/70 sm:block">
            {t("brand.tagline")}
          </div>
        )}

        <AnimatePresence>
          {menuOpen && (
            <motion.div
              id="mobile-menu"
              initial={reduce ? false : { opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduce ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] as const }}
              className="border-t border-ink/10 bg-cream px-5 pb-5 pt-3 lg:hidden"
            >
              <div className="flex flex-col">
                <NavItems onNavigate={() => setMenuOpen(false)} />
                <div className="my-3 h-px bg-ink/10" />
                {SECONDARY_NAV.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    onClick={() => setMenuOpen(false)}
                    className="rounded-md px-3 py-2 text-[15px] text-ink/75 hover:bg-ink/5 hover:text-ink"
                  >
                    {t(item.key)}
                  </NavLink>
                ))}
              </div>
              <div className="mt-4">
                <LanguageSwitch />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main id="main" className="flex-1">
        {children}
      </main>

      <footer className="mt-20 border-t border-ink/10 bg-white">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
          <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid size-8 place-items-center rounded-lg bg-ink font-display text-base leading-none text-cream">
                  መ
                </span>
                <span className="font-display text-lg font-semibold text-ink">Mengede · መንገዴ</span>
              </div>
              <p className="mt-4 max-w-sm text-[16px] leading-relaxed text-ink/75">{t("footer.blurb")}</p>
            </div>

            <div>
              <h2 className="font-display text-[15px] font-semibold tracking-wide text-ink">
                {t("footer.explore")}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {PRIMARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[15px] text-ink/75 transition-colors hover:text-sage">
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-display text-[15px] font-semibold tracking-wide text-ink">
                {t("footer.project")}
              </h2>
              <ul className="mt-4 space-y-2.5">
                {SECONDARY_NAV.map((item) => (
                  <li key={item.to}>
                    <Link to={item.to} className="text-[15px] text-ink/75 transition-colors hover:text-sage">
                      {t(item.key)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 border-t border-ink/10 pt-6">
            <p className="max-w-3xl text-[13px] leading-relaxed text-ink/65">{t("footer.disclaimer")}</p>
            <p className="mt-3 max-w-3xl text-[13px] leading-relaxed text-ink/55">{t("footer.reviewNote")}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}