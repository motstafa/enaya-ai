"use client";

import Link from "next/link";
import type { Language } from "@/types/emergency";

interface EmergencyButtonProps {
  language: Language;
}

export default function EmergencyButton({ language }: EmergencyButtonProps) {
  const handleClick = () => {
    // Haptic feedback on mobile
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate([100, 50, 100]);
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Outer pulsing rings */}
      <div className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-emergency-red/20 animate-pulse-ring" />
      <div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-emergency-red/15 animate-pulse-ring"
        style={{ animationDelay: "0.5s" }}
      />
      <div
        className="absolute w-56 h-56 sm:w-64 sm:h-64 rounded-full border-2 border-emergency-red/10 animate-pulse-ring"
        style={{ animationDelay: "1s" }}
      />

      {/* Main button */}
      <Link
        href="/emergency"
        onClick={handleClick}
        className="relative z-10 flex flex-col items-center justify-center w-48 h-48 sm:w-56 sm:h-56 rounded-full
          bg-gradient-to-br from-emergency-red to-emergency-red-dark
          animate-pulse-emergency
          hover:from-red-500 hover:to-red-700
          active:scale-95
          transition-transform duration-150
          focus:outline-none focus-visible:ring-4 focus-visible:ring-emergency-red/50"
        aria-label={
          language === "en"
            ? "Start Emergency Guide"
            : "ابدأ دليل الطوارئ"
        }
      >
        {/* Cross icon */}
        <svg
          className="w-14 h-14 sm:w-16 sm:h-16 text-white mb-2"
          viewBox="0 0 24 24"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
        </svg>

        <span className="text-white text-base sm:text-lg font-bold tracking-wide text-center leading-tight px-4">
          {language === "en" ? (
            <>
              START
              <br />
              EMERGENCY
              <br />
              GUIDE
            </>
          ) : (
            <>
              ابدأ دليل
              <br />
              الطوارئ
            </>
          )}
        </span>
      </Link>
    </div>
  );
}
