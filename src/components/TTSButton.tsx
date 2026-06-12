"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type { Language } from "@/types/emergency";

interface TTSButtonProps {
  text: string;
  language: Language;
  size?: "sm" | "md";
}

export default function TTSButton({ text, language, size = "md" }: TTSButtonProps) {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggle = useCallback(() => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    // Cancel any previous speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = language === "ar" ? "ar-LB" : "en-US";
    utterance.rate = 0.9; // Slightly slower for clarity in emergencies
    utterance.pitch = 1;
    utterance.volume = 1;

    // Try to find an appropriate voice
    const voices = window.speechSynthesis.getVoices();
    const langPrefix = language === "ar" ? "ar" : "en";
    const matchingVoice = voices.find((v) => v.lang.startsWith(langPrefix));
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }

    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);

    utteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  }, [text, language, isSpeaking]);

  const sizeClasses =
    size === "sm"
      ? "w-8 h-8 text-sm"
      : "w-10 h-10 text-base";

  return (
    <button
      onClick={handleToggle}
      className={`${sizeClasses} rounded-full flex items-center justify-center
        transition-all duration-200
        ${
          isSpeaking
            ? "bg-info-blue text-white ring-4 ring-info-blue/30 animate-breathing"
            : "bg-surface-elevated border border-border text-text-secondary hover:text-text-primary hover:bg-surface-hover hover:border-border-light"
        }`}
      aria-label={isSpeaking ? "Stop speaking" : "Read aloud"}
      title={
        isSpeaking
          ? language === "ar"
            ? "إيقاف القراءة"
            : "Stop speaking"
          : language === "ar"
          ? "اقرأ بصوت عالٍ"
          : "Read aloud"
      }
    >
      {isSpeaking ? (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <rect x="6" y="6" width="12" height="12" rx="2" />
        </svg>
      ) : (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M3 9v6h4l5 5V4L7 9H3zm13.5 3c0-1.77-1.02-3.29-2.5-4.03v8.05c1.48-.73 2.5-2.25 2.5-4.02zM14 3.23v2.06c2.89.86 5 3.54 5 6.71s-2.11 5.85-5 6.71v2.06c4.01-.91 7-4.49 7-8.77s-2.99-7.86-7-8.77z" />
        </svg>
      )}
    </button>
  );
}
