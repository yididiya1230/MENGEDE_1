import { ChatCircleText, Lock, ShieldCheck, UserMinus, WifiSlash } from "@phosphor-icons/react";
import { useLang } from "../i18n";

const COMMITMENTS = [
  { key: "1", icon: UserMinus },
  { key: "2", icon: ShieldCheck },
  { key: "3", icon: Lock },
  { key: "4", icon: WifiSlash },
  { key: "5", icon: ChatCircleText },
];

export default function Privacy() {
  const { t } = useLang();

  return (
    <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
      <header>
        <p className="flex items-center gap-3 text-[13px] font-medium uppercase tracking-[0.22em] text-sage">
          <span aria-hidden className="h-px w-8 bg-gold" />
          {t("nav.privacy")}
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.1rem,4.6vw,3.2rem)] font-semibold leading-[1.08] tracking-tight text-ink text-balance">
          {t("privacy.title")}
        </h1>
        <p className="mt-4 text-[18px] leading-relaxed text-ink/80 text-pretty">{t("privacy.lede")}</p>
      </header>

      <div className="mt-10 space-y-4">
        {COMMITMENTS.map((item) => {
          const Icon = item.icon;
          return (
            <section key={item.key} className="rounded-2xl border border-ink/12 bg-white p-6">
              <div className="flex items-start gap-3.5">
                <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-sage/12 text-sage">
                  <Icon size={20} weight="duotone" aria-hidden />
                </span>
                <div>
                  <h2 className="font-display text-[18px] font-semibold leading-snug text-ink">
                    {t(`privacy.${item.key}.title`)}
                  </h2>
                  <p className="mt-2 text-[16px] leading-relaxed text-ink/78">{t(`privacy.${item.key}.body`)}</p>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <aside className="mt-8 rounded-2xl border border-[#D69A68]/45 bg-[#FBF1E6] p-6">
        <p className="text-[16px] leading-relaxed text-[#5C3A1D]">{t("privacy.outro")}</p>
      </aside>

      <p className="mt-8 text-[13px] leading-relaxed text-ink/60">{t("footer.disclaimer")}</p>
    </div>
  );
}