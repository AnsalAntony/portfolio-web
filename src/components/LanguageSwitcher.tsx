"use client";

import { useLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { Link, usePathname } from "@/i18n/navigation";

const LABELS: Record<string, string> = {
  en: "EN",
  sv: "SV",
};

export default function LanguageSwitcher() {
  const locale = useLocale();
  const pathname = usePathname();

  return (
    <div className="flex items-center gap-1 rounded-full border border-surface-border p-1 text-xs font-medium">
      {routing.locales.map((loc) => (
        <Link
          key={loc}
          href={pathname}
          locale={loc}
          className={`px-2.5 py-1 rounded-full transition ${
            loc === locale
              ? "bg-gradient-to-r from-violet-500 to-pink-500 text-white"
              : "text-muted hover:text-foreground"
          }`}
        >
          {LABELS[loc] ?? loc.toUpperCase()}
        </Link>
      ))}
    </div>
  );
}
