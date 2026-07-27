"use client";

import { useLanguage } from "../context/LanguageContext";

export default function LanguageToggle({ className = "" }) {
  const { lang, toggleLanguage } = useLanguage();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Toggle language between English and Nepali"
      className={
        "font-label-sm text-label-sm tracking-wider transition-colors " +
        className
      }
    >
      <span className={lang === "en" ? "text-primary font-bold" : "text-on-surface-variant"}>
        EN
      </span>
      <span className="text-on-surface-variant">/</span>
      <span className={lang === "np" ? "text-primary font-bold" : "text-on-surface-variant"}>
        नेपाली
      </span>
    </button>
  );
}
