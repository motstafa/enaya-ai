"use client";

import TTSButton from "./TTSButton";
import type { Language } from "@/types/emergency";

interface AIGuidanceProps {
  response: string;
  isLoading: boolean;
  language: Language;
  onRestart: () => void;
}

export default function AIGuidance({
  response,
  isLoading,
  language,
  onRestart,
}: AIGuidanceProps) {
  if (isLoading && !response) {
    return (
      <div className="w-full max-w-md mx-auto px-4 animate-fade-in-up">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-emergency-red/15 mb-4">
            <svg className="w-10 h-10 text-emergency-red animate-spin-slow" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-text-primary mb-2">
            {language === "en"
              ? "Analyzing situation..."
              : "جارٍ تحليل الوضع..."}
          </h2>
          <p className="text-sm text-text-secondary">
            {language === "en"
              ? "Generating personalized first-aid instructions"
              : "يتم إنشاء تعليمات إسعافات أولية مخصصة"}
          </p>
        </div>

        {/* Shimmer skeleton */}
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-4 bg-surface-elevated rounded-lg animate-shimmer"
              style={{ width: `${90 - i * 10}%`, animationDelay: `${i * 0.1}s` }}
            />
          ))}
        </div>
      </div>
    );
  }

  // Parse the response into sections for TTS
  const paragraphs = response
    .split("\n")
    .filter((line) => line.trim().length > 0);

  return (
    <div
      className="w-full max-w-md mx-auto px-4 animate-fade-in-up"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-safe-green/15 flex items-center justify-center">
            <svg className="w-5 h-5 text-safe-green" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                clipRule="evenodd"
              />
            </svg>
          </div>
          <h2 className="text-lg font-bold text-text-primary">
            {language === "en" ? "First-Aid Instructions" : "تعليمات الإسعافات الأولية"}
          </h2>
        </div>
        <TTSButton text={response} language={language} />
      </div>

      {/* Instructions */}
      <div className="glass rounded-2xl p-5 space-y-3 stagger-children">
        {paragraphs.map((paragraph, index) => {
          const isHeader =
            paragraph.startsWith("#") ||
            paragraph.startsWith("**") ||
            paragraph.startsWith("##");
          const isBullet =
            paragraph.startsWith("-") ||
            paragraph.startsWith("•") ||
            /^\d+[\.\)]/.test(paragraph.trim());

          const cleanText = paragraph
            .replace(/^#+\s*/, "")
            .replace(/\*\*/g, "")
            .replace(/^[-•]\s*/, "")
            .replace(/^\d+[\.\)]\s*/, "");

          if (isHeader) {
            return (
              <div key={index} className="flex items-center gap-2 pt-2">
                <h3 className="text-base font-bold text-emergency-red">
                  {cleanText}
                </h3>
              </div>
            );
          }

          if (isBullet) {
            return (
              <div
                key={index}
                className="flex items-start gap-3 py-1.5 px-3 rounded-lg bg-surface/50"
              >
                <span className="text-emergency-red font-bold mt-0.5 flex-shrink-0">
                  {/^\d+/.test(paragraph.trim())
                    ? paragraph.trim().match(/^\d+/)?.[0] + "."
                    : "•"}
                </span>
                <p className="text-sm text-text-primary leading-relaxed flex-1">
                  {cleanText}
                </p>
                <TTSButton text={cleanText} language={language} size="sm" />
              </div>
            );
          }

          return (
            <p
              key={index}
              className="text-sm text-text-secondary leading-relaxed"
            >
              {paragraph}
            </p>
          );
        })}

        {isLoading && (
          <div className="flex items-center gap-2 py-2">
            <div className="w-1.5 h-1.5 rounded-full bg-emergency-red animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-emergency-red animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-1.5 h-1.5 rounded-full bg-emergency-red animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
        )}
      </div>

      {/* Emergency number reminder */}
      <div className="mt-5 p-4 rounded-xl bg-emergency-red/10 border border-emergency-red/20">
        <div className="flex items-center gap-3">
          <span className="text-2xl">📞</span>
          <div>
            <p className="text-sm font-bold text-emergency-red">
              {language === "en"
                ? "Call 140 (Red Cross) as soon as possible"
                : "اتصل بـ 140 (الصليب الأحمر) في أقرب وقت"}
            </p>
            <p className="text-xs text-text-muted mt-0.5">
              {language === "en"
                ? "Professional help is always the priority"
                : "المساعدة المتخصصة هي الأولوية دائماً"}
            </p>
          </div>
        </div>
      </div>

      {/* Restart button */}
      {!isLoading && response && (
        <div className="mt-6 space-y-3 animate-fade-in">
          <a
            href="tel:140"
            className="w-full flex items-center justify-center gap-2 py-4 rounded-xl bg-safe-green text-white font-bold text-lg hover:bg-safe-green-dark active:scale-[0.98] transition-all duration-200"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
            </svg>
            {language === "en" ? "Call 140 — Red Cross" : "اتصل 140 — الصليب الأحمر"}
          </a>
          <button
            onClick={onRestart}
            className="w-full py-3.5 rounded-xl border-2 border-border text-text-secondary font-semibold hover:bg-surface-elevated hover:border-border-light hover:text-text-primary active:scale-[0.98] transition-all duration-200"
          >
            {language === "en" ? "🔄 New Emergency" : "🔄 حالة طوارئ جديدة"}
          </button>
        </div>
      )}
    </div>
  );
}
