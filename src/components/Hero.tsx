"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

export default function Hero() {
  const t = useTranslations("Hero");
  const roles = t.raw("roles") as string[];
  const [text, setText] = useState("");

  useEffect(() => {
    let phraseIndex = 0;
    let charIndex = 0;
    let deleting = false;
    let timeoutId: ReturnType<typeof setTimeout>;

    const tick = () => {
      const word = roles[phraseIndex];
      setText(deleting ? word.slice(0, charIndex--) : word.slice(0, charIndex++));

      if (!deleting && charIndex === word.length + 1) {
        deleting = true;
        timeoutId = setTimeout(tick, 1400);
        return;
      }
      if (deleting && charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % roles.length;
      }
      timeoutId = setTimeout(tick, deleting ? 45 : 90);
    };

    tick();
    return () => clearTimeout(timeoutId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <header className="relative max-w-5xl mx-auto px-6 pt-20 pb-20 text-center">
      <p className="inline-flex items-center gap-2 text-sm text-emerald-500 dark:text-emerald-300 bg-emerald-400/10 border border-emerald-400/30 rounded-full px-4 py-1.5 mb-8">
        <span className="w-2 h-2 bg-emerald-400 rounded-full pulse-dot" />
        {t("available")}
      </p>
      <h1 className="text-5xl sm:text-7xl font-extrabold mb-4">
        {t("greeting")} <span className="grad-text">{t("name")}</span>
      </h1>
      <h2 className="text-2xl sm:text-3xl font-semibold text-muted mb-2">
        <span>{text}</span>
        <span className="cursor">&nbsp;</span>
      </h2>
      <p className="max-w-xl mx-auto text-muted leading-relaxed mt-6 mb-10">
        {t.rich("intro", {
          bank: (chunks) => <span className="text-foreground font-medium">{chunks}</span>,
        })}
      </p>
      <div className="flex justify-center gap-4 flex-wrap">
        <a
          href="#projects"
          className="glow-btn inline-block bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 text-white font-semibold rounded-full px-8 py-3.5 hover:scale-105 transition shadow-lg shadow-fuchsia-500/20"
        >
          🚀 {t("ctaWork")}
        </a>
        <a
          href="#contact"
          className="inline-block border border-surface-border font-semibold rounded-full px-8 py-3.5 hover:border-pink-400 hover:text-pink-400 transition"
        >
          ✉️ {t("ctaContact")}
        </a>
      </div>
    </header>
  );
}
