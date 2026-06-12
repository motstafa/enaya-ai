"use client";

import type { Language } from "@/types/emergency";

interface LanguageToggleProps {
  language: Language;
  onToggle: (lang: Language) => void;
}

export default function LanguageToggle({
  language,
  onToggle,
}: LanguageToggleProps) {
  return (
    <button
      onClick={() => onToggle(language === "en" ? "ar" : "en")}
      className="group relative flex items-center gap-2 px-3 py-1.5 rounded-full border border-border hover:border-border-light bg-surface/50 hover:bg-surface-elevated transition-all duration-200"
      aria-label={
        language === "en" ? "Switch to Arabic" : "Switch to English"
      }
    >
      <span
        className={`text-sm font-semibold transition-colors ${
          language === "en" ? "text-text-primary" : "text-text-muted"
        }`}
      >
        EN
      </span>
      <div className="relative w-9 h-5 rounded-full bg-border">
        <div
          className={`absolute top-0.5 w-4 h-4 rounded-full bg-emergency-red transition-transform duration-200 ${
            language === "ar" ? "translate-x-[18px]" : "translate-x-0.5"
          }`}
        />
      </div>
      <span
        className={`text-sm font-semibold transition-colors ${
          language === "ar" ? "text-text-primary" : "text-text-muted"
        }`}
      >
        عربي
      </span>
    </button>
  );
}
