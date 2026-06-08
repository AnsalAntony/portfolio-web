import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

export default function About() {
  const t = useTranslations("About");

  return (
    <Reveal className="max-w-5xl mx-auto px-6 py-14">
      <section id="about">
        <h2 className="text-2xl font-bold mb-6">✨ {t("heading")}</h2>
        <p className="max-w-2xl text-muted leading-relaxed">{t("body")}</p>
      </section>
    </Reveal>
  );
}
