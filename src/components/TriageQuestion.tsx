"use client";

import { useState } from "react";
import type { Language } from "@/types/emergency";

interface TriageQuestionProps {
  title: string;
  subtitle: string;
  icon: string;
  options: {
    value: string;
    label: string;
    icon: string;
    color: "red" | "green" | "amber" | "blue";
  }[];
  multiSelect?: boolean;
  language: Language;
  onAnswer: (value: string | string[]) => void;
}

const COLOR_MAP = {
  red: {
    bg: "bg-emergency-red/10 hover:bg-emergency-red/20 active:bg-emergency-red/30",
    border: "border-emergency-red/30 hover:border-emergency-red/50",
    text: "text-emergency-red",
    selectedBg: "bg-emergency-red/25",
    selectedBorder: "border-emergency-red",
  },
  green: {
    bg: "bg-safe-green/10 hover:bg-safe-green/20 active:bg-safe-green/30",
    border: "border-safe-green/30 hover:border-safe-green/50",
    text: "text-safe-green",
    selectedBg: "bg-safe-green/25",
    selectedBorder: "border-safe-green",
  },
  amber: {
    bg: "bg-warning-amber/10 hover:bg-warning-amber/20 active:bg-warning-amber/30",
    border: "border-warning-amber/30 hover:border-warning-amber/50",
    text: "text-warning-amber",
    selectedBg: "bg-warning-amber/25",
    selectedBorder: "border-warning-amber",
  },
  blue: {
    bg: "bg-info-blue/10 hover:bg-info-blue/20 active:bg-info-blue/30",
    border: "border-info-blue/30 hover:border-info-blue/50",
    text: "text-info-blue",
    selectedBg: "bg-info-blue/25",
    selectedBorder: "border-info-blue",
  },
};

export default function TriageQuestion({
  title,
  subtitle,
  icon,
  options,
  multiSelect = false,
  language,
  onAnswer,
}: TriageQuestionProps) {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  const handleOptionClick = (value: string) => {
    if (!multiSelect) {
      // Haptic feedback
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(50);
      }
      onAnswer(value);
      return;
    }

    setSelectedValues((prev) => {
      if (prev.includes(value)) {
        return prev.filter((v) => v !== value);
      }
      return [...prev, value];
    });
  };

  const handleSubmitMulti = () => {
    if (selectedValues.length > 0) {
      if (typeof navigator !== "undefined" && "vibrate" in navigator) {
        navigator.vibrate(50);
      }
      onAnswer(selectedValues);
    }
  };

  return (
    <div
      className="w-full max-w-md mx-auto px-4 animate-fade-in-up"
      dir={language === "ar" ? "rtl" : "ltr"}
    >
      {/* Question header */}
      <div className="text-center mb-6">
        <div className="text-5xl mb-3" role="img" aria-hidden="true">
          {icon}
        </div>
        <h2 className="text-xl sm:text-2xl font-bold text-text-primary mb-2 leading-tight">
          {title}
        </h2>
        <p className="text-sm text-text-secondary leading-relaxed">
          {subtitle}
        </p>
      </div>

      {/* Options */}
      <div className="space-y-3 stagger-children">
        {options.map((option) => {
          const colors = COLOR_MAP[option.color];
          const isSelected = selectedValues.includes(option.value);

          return (
            <button
              key={option.value}
              onClick={() => handleOptionClick(option.value)}
              className={`w-full flex items-center gap-4 px-5 py-4 rounded-xl border-2 transition-all duration-200
                ${
                  isSelected
                    ? `${colors.selectedBg} ${colors.selectedBorder}`
                    : `${colors.bg} ${colors.border}`
                }
                active:scale-[0.98]`}
            >
              {multiSelect && (
                <div
                  className={`w-5 h-5 rounded-md border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                    isSelected
                      ? `${colors.selectedBorder} ${colors.selectedBg}`
                      : "border-border"
                  }`}
                >
                  {isSelected && (
                    <svg
                      className={`w-3 h-3 ${colors.text}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
              )}
              <span className="text-2xl flex-shrink-0" aria-hidden="true">
                {option.icon}
              </span>
              <span className="text-base sm:text-lg font-semibold text-text-primary text-start flex-1">
                {option.label}
              </span>
              {!multiSelect && (
                <svg
                  className={`w-5 h-5 ${colors.text} flex-shrink-0 ${
                    language === "ar" ? "rotate-180" : ""
                  }`}
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              )}
            </button>
          );
        })}
      </div>

      {/* Submit button for multi-select */}
      {multiSelect && (
        <div className="mt-6 animate-fade-in">
          <button
            onClick={handleSubmitMulti}
            disabled={selectedValues.length === 0}
            className={`w-full py-4 rounded-xl font-bold text-lg transition-all duration-200
              ${
                selectedValues.length > 0
                  ? "bg-emergency-red text-white hover:bg-red-500 active:scale-[0.98]"
                  : "bg-surface border border-border text-text-muted cursor-not-allowed"
              }`}
          >
            {language === "en"
              ? `Continue${selectedValues.length > 0 ? ` (${selectedValues.length} selected)` : ""}`
              : `متابعة${selectedValues.length > 0 ? ` (${selectedValues.length} مختار)` : ""}`}
          </button>
        </div>
      )}
    </div>
  );
}
