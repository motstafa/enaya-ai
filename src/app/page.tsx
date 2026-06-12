"use client";

import { useState, useEffect } from "react";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import EmergencyButton from "@/components/EmergencyButton";
import LanguageToggle from "@/components/LanguageToggle";
import type { Language } from "@/types/emergency";

export default function Home() {
  const [language, setLanguage] = useState<Language>("en");

  // Persist language selection
  useEffect(() => {
    const saved = localStorage.getItem("sanad-language") as Language | null;
    if (saved === "ar" || saved === "en") {
      setLanguage(saved);
    }
  }, []);

  const handleLanguageToggle = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem("sanad-language", lang);
  };

  return (
    <div className="flex flex-col min-h-dvh bg-gradient-emergency">
      <DisclaimerBanner language={language} />

      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-emergency-red/20 flex items-center justify-center">
            <svg
              className="w-5 h-5 text-emergency-red"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
            </svg>
          </div>
          <span className="text-lg font-bold text-text-primary tracking-tight">
            Sanad<span className="text-emergency-red">AI</span>
          </span>
        </div>
        <LanguageToggle language={language} onToggle={handleLanguageToggle} />
      </header>

      {/* Main content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8 -mt-8">
        {/* Logo & Title */}
        <div className="text-center mb-10 animate-fade-in-up">
          <h1
            className="text-6xl sm:text-7xl font-black text-text-primary mb-2 tracking-tight"
            dir="rtl"
          >
            سند
          </h1>
          <p className="text-lg sm:text-xl text-text-secondary font-medium">
            {language === "en"
              ? "AI Emergency First-Aid Assistant"
              : "مساعد إسعافات أولية ذكي"}
          </p>
          <p className="text-sm text-text-muted mt-2 max-w-xs mx-auto leading-relaxed">
            {language === "en"
              ? "Step-by-step guidance when every second counts and help is delayed."
              : "إرشادات خطوة بخطوة عندما كل ثانية مهمة والمساعدة متأخرة."}
          </p>
        </div>

        {/* Emergency Button */}
        <div className="animate-fade-in" style={{ animationDelay: "0.3s" }}>
          <EmergencyButton language={language} />
        </div>

        {/* Bottom info */}
        <div
          className="mt-12 text-center animate-fade-in"
          style={{ animationDelay: "0.6s" }}
        >
          <div className="flex items-center justify-center gap-6 text-text-muted">
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs font-medium">
                {language === "en" ? "AI-Powered" : "مدعوم بالذكاء الاصطناعي"}
              </span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs font-medium">
                {language === "en" ? "Instant Response" : "استجابة فورية"}
              </span>
            </div>
            <div className="w-px h-4 bg-border" />
            <div className="flex items-center gap-1.5">
              <svg
                className="w-4 h-4"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path
                  fillRule="evenodd"
                  d="M7 4a3 3 0 016 0v4a3 3 0 11-6 0V4zm4 10.93A7.001 7.001 0 0017 8a1 1 0 10-2 0A5 5 0 015 8a1 1 0 00-2 0 7.001 7.001 0 006 6.93V17H6a1 1 0 100 2h8a1 1 0 100-2h-3v-2.07z"
                  clipRule="evenodd"
                />
              </svg>
              <span className="text-xs font-medium">
                {language === "en" ? "Voice Guide" : "دليل صوتي"}
              </span>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-3 text-center">
        <p className="text-xs text-text-muted">
          {language === "en"
            ? "Designed for Lebanon 🇱🇧 · Crisis response · Open source"
            : "مصمم للبنان 🇱🇧 · استجابة للأزمات · مفتوح المصدر"}
        </p>
      </footer>
    </div>
  );
}
