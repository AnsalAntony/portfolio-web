"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

function Counter({ target, label }: { target: number; label: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const [value, setValue] = useState(0);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        let current = 0;
        const step = () => {
          current += Math.max(1, target / 40);
          if (current < target) {
            setValue(Math.floor(current));
            requestAnimationFrame(step);
          } else {
            setValue(target);
          }
        };
        step();
        observer.unobserve(node);
      },
      { threshold: 0.5 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div>
      <p ref={ref} className="counter text-3xl sm:text-4xl font-extrabold grad-text">
        {value}+
      </p>
      <p className="text-xs text-muted mt-1 uppercase tracking-wide">{label}</p>
    </div>
  );
}

export default function Stats() {
  const t = useTranslations("Stats");

  return (
    <section className="max-w-5xl mx-auto px-6 -mt-4 mb-4 grid grid-cols-3 gap-6 text-center">
      <Counter target={10} label={t("years")} />
      <Counter target={20} label={t("apps")} />
      <Counter target={2} label={t("countries")} />
    </section>
  );
}
