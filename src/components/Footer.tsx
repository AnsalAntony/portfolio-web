import { useTranslations } from "next-intl";

export default function Footer() {
  const t = useTranslations("Footer");

  return (
    <footer className="text-center text-muted text-xs pb-10">
      © {new Date().getFullYear()} Ansal Antony · {t("text")}
    </footer>
  );
}
