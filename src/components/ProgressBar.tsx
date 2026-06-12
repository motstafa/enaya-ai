"use client";

import type { TriageStep, Language } from "@/types/emergency";

interface ProgressBarProps {
  currentStep: TriageStep;
  language: Language;
}

const STEPS: { id: TriageStep; label: { en: string; ar: string }; icon: string }[] = [
  { id: "CONSCIOUSNESS", label: { en: "Conscious", ar: "الوعي" }, icon: "🧠" },
  { id: "BREATHING", label: { en: "Breathing", ar: "التنفس" }, icon: "💨" },
  { id: "BLEEDING", label: { en: "Bleeding", ar: "النزيف" }, icon: "🩸" },
  { id: "TRAUMA_TYPE", label: { en: "Trauma", ar: "الإصابة" }, icon: "🩹" },
  { id: "AI_GUIDANCE", label: { en: "Guidance", ar: "الإرشادات" }, icon: "✨" },
];

export default function ProgressBar({ currentStep, language }: ProgressBarProps) {
  const currentIndex = STEPS.findIndex((s) => s.id === currentStep);

  return (
    <div className="w-full max-w-md mx-auto px-4 py-3">
      {/* Step indicators */}
      <div className="flex items-center justify-between relative">
        {/* Background line */}
        <div className="absolute top-4 left-0 right-0 h-0.5 bg-border" />
        {/* Progress line */}
        <div
          className="absolute top-4 left-0 h-0.5 bg-emergency-red transition-all duration-500 ease-out"
          style={{
            width: `${(currentIndex / (STEPS.length - 1)) * 100}%`,
          }}
        />

        {STEPS.map((step, index) => {
          const isCompleted = index < currentIndex;
          const isCurrent = index === currentIndex;

          return (
            <div
              key={step.id}
              className="relative flex flex-col items-center z-10"
            >
              {/* Circle */}
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                  isCompleted
                    ? "bg-safe-green text-white scale-90"
                    : isCurrent
                    ? "bg-emergency-red text-white scale-110 ring-4 ring-emergency-red/30"
                    : "bg-surface border border-border text-text-muted scale-90"
                }`}
              >
                {isCompleted ? (
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                ) : (
                  <span>{step.icon}</span>
                )}
              </div>

              {/* Label */}
              <span
                className={`mt-1.5 text-[10px] font-medium transition-colors whitespace-nowrap ${
                  isCurrent
                    ? "text-emergency-red"
                    : isCompleted
                    ? "text-safe-green"
                    : "text-text-muted"
                }`}
              >
                {step.label[language]}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
