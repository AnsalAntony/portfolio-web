import { useTranslations } from "next-intl";
import Reveal from "./Reveal";

export default function Contact() {
  const t = useTranslations("Contact");

  return (
    <Reveal className="relative max-w-5xl mx-auto px-6 py-24 text-center">
      <section id="contact">
        <h2 className="text-3xl sm:text-4xl font-extrabold mb-4">
          {t.rich("heading", {
            highlight: (chunks) => <span className="grad-text">{chunks}</span>,
          })}
        </h2>
        <p className="text-muted max-w-md mx-auto mb-10">{t("body")}</p>
        <a
          href="mailto:ansalantonyk@gmail.com"
          className="glow-btn inline-block bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-white font-semibold rounded-full px-10 py-4 hover:scale-105 transition shadow-lg shadow-fuchsia-500/20"
        >
          ✉️ {t("cta")}
        </a>
      </section>
    </Reveal>
  );
}
