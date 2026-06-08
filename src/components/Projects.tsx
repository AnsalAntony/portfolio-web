import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

const ICONS = ["📰", "📊", "🎓", "👶"];
const GRADIENTS = [
  "from-violet-500 to-fuchsia-500",
  "from-cyan-500 to-blue-500",
  "from-amber-400 to-orange-500",
  "from-emerald-400 to-teal-500",
];
const ACCENTS = [
  "text-fuchsia-500 dark:text-fuchsia-300",
  "text-cyan-600 dark:text-cyan-300",
  "text-amber-600 dark:text-amber-300",
  "text-emerald-600 dark:text-emerald-300",
];

type ProjectItem = { category: string; name: string; description: string };

export default function Projects() {
  const t = useTranslations("Projects");
  const items = t.raw("items") as ProjectItem[];

  return (
    <Reveal className="max-w-5xl mx-auto px-6 py-14">
      <section id="projects">
        <h2 className="text-2xl font-bold mb-10">💼 {t("heading")}</h2>
        <Reveal stagger className="grid sm:grid-cols-2 gap-6">
          {items.map((item, i) => (
            <div
              key={item.name}
              className="tilt-card bg-surface border border-surface-border rounded-2xl p-6"
            >
              <div
                className={`h-28 rounded-xl bg-gradient-to-br ${GRADIENTS[i % GRADIENTS.length]} mb-4 flex items-center justify-center text-3xl`}
              >
                {ICONS[i % ICONS.length]}
              </div>
              <p className={`text-xs font-mono mb-1 ${ACCENTS[i % ACCENTS.length]}`}>{item.category}</p>
              <h3 className="text-lg font-bold mb-1">{item.name}</h3>
              <p className="text-sm text-muted">{item.description}</p>
            </div>
          ))}
        </Reveal>
      </section>
    </Reveal>
  );
}
