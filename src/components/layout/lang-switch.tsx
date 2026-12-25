"use client";

import { setLang, useLang, type Lang } from "@/lib/lang";

const OPTIONS: { lang: Lang; label: string; name: string }[] = [
  { lang: "th", label: "TH", name: "ภาษาไทย" },
  { lang: "en", label: "EN", name: "English" },
];

export function LangSwitch() {
  const current = useLang();
  return (
    <div className="lang-switch" role="group" aria-label="ภาษา / Language">
      {OPTIONS.map(({ lang, label, name }) => (
        <button
          key={lang}
          type="button"
          lang={lang}
          aria-label={name}
          aria-pressed={lang === current}
          onClick={() => setLang(lang)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
