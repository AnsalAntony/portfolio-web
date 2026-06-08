import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

export default function Resume() {
  const t = useTranslations("Resume");

  return (
    <Reveal className="max-w-5xl mx-auto px-6 py-14">
      <section className="tilt-card bg-surface border border-surface-border rounded-2xl p-8 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div>
          <h2 className="text-xl font-bold mb-1">📄 {t("heading")}</h2>
          <p className="text-sm text-muted">{t("body")}</p>
        </div>
        <div className="flex gap-3 flex-wrap justify-center">
          <a
            href="/resume/ansal-antony-resume.pdf"
            download
            className="glow-btn inline-flex items-center gap-2 bg-gradient-to-r from-violet-500 to-pink-500 text-white font-semibold rounded-full px-6 py-3 text-sm hover:scale-105 transition shadow-lg shadow-fuchsia-500/20"
          >
            ⬇️ {t("pdf")}
          </a>
          <a
            href="/resume/ansal-antony-resume.docx"
            download
            className="inline-flex items-center gap-2 border border-surface-border font-semibold rounded-full px-6 py-3 text-sm hover:border-pink-400 hover:text-pink-400 transition"
          >
            ⬇️ {t("word")}
          </a>
        </div>
      </section>
    </Reveal>
  );
}
