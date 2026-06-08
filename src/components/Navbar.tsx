"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const t = useTranslations("Nav");

  return (
    <nav className="max-w-5xl mx-auto flex items-center justify-between gap-4 px-6 py-6 sticky top-0 backdrop-blur-md bg-background/60 z-30 rounded-b-2xl">
      <Link href="/" className="font-bold text-lg">
        Ansal<span className="text-pink-400">.</span>dev
      </Link>
      <div className="hidden md:flex gap-8 text-sm text-muted">
        <a href="#about" className="hover:text-pink-400 transition">{t("about")}</a>
        <a href="#projects" className="hover:text-pink-400 transition">{t("projects")}</a>
        <a href="#experience" className="hover:text-pink-400 transition">{t("experience")}</a>
        <a href="#contact" className="hover:text-pink-400 transition">{t("contact")}</a>
      </div>
      <div className="flex items-center gap-3">
        <LanguageSwitcher />
        <ThemeToggle />
        <a
          href="#contact"
          className="glow-btn hidden sm:inline-block text-sm bg-gradient-to-r from-violet-500 to-pink-500 text-white rounded-full px-5 py-2 font-medium hover:shadow-lg hover:shadow-pink-500/30 transition"
        >
          {t("talk")}
        </a>
      </div>
    </nav>
  );
}
