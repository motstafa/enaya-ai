"use client";

import type { Language } from "@/types/emergency";

interface DisclaimerBannerProps {
  language: Language;
}

export default function DisclaimerBanner({ language }: DisclaimerBannerProps) {
  const text =
    language === "ar"
      ? "⚠️ سند يوفر إرشادات إسعافية فورية أثناء تأخر سيارات الإسعاف. لا يُغني عن الخدمات الطبية المتخصصة. اتصل بـ 140 (الصليب الأحمر) فوراً."
      : "⚠️ Sanad AI provides immediate first-aid guidance during ambulance delays. It does NOT replace professional medical services. Call 140 (Red Cross) immediately if accessible.";

  return (
    <div
      role="alert"
      className="w-full bg-emergency-red/15 border-b border-emergency-red/30 px-4 py-2.5 text-center"
    >
      <p
        className="text-xs sm:text-sm font-medium text-emergency-red leading-relaxed max-w-3xl mx-auto"
        dir={language === "ar" ? "rtl" : "ltr"}
      >
        {text}
      </p>
    </div>
  );
}
