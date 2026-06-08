import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

type ExperienceItem = { role: string; description: string; current: boolean };

export default function Experience() {
  const t = useTranslations("Experience");
  const items = t.raw("items") as ExperienceItem[];

  return (
    <Reveal className="max-w-5xl mx-auto px-6 py-14">
      <section id="experience">
        <h2 className="text-2xl font-bold mb-10">📈 {t("heading")}</h2>
        <div className="space-y-6">
          {items.map((item) => (
            <div
              key={item.role}
              className="flex gap-6 items-start tilt-card bg-surface border border-surface-border rounded-2xl p-6"
            >
              <span
                className={`w-3 h-3 mt-1.5 rounded-full shrink-0 ${
                  item.current ? "bg-emerald-400 pulse-dot" : "bg-slate-400"
                }`}
              />
              <div>
                <h3 className="font-semibold">
                  {item.role}{" "}
                  {item.current && (
                    <span className="text-emerald-600 dark:text-emerald-300 text-xs font-mono">— {t("current")}</span>
                  )}
                </h3>
                <p className="text-sm text-muted mt-1">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </Reveal>
  );
}
