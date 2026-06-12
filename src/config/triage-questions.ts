import type { TriageStep, TriageQuestionConfig } from "@/types/emergency";

export const TRIAGE_QUESTIONS: Record<
  Exclude<TriageStep, "AI_GUIDANCE">,
  TriageQuestionConfig
> = {
  CONSCIOUSNESS: {
    id: "CONSCIOUSNESS",
    title: {
      en: "Is the person conscious?",
      ar: "هل الشخص واعٍ؟",
    },
    subtitle: {
      en: "Gently tap their shoulders and ask loudly: \"Can you hear me?\"",
      ar: "اضرب بلطف على كتفيهم واسأل بصوت عالٍ: \"هل تسمعني؟\"",
    },
    icon: "🧠",
    options: [
      {
        value: "responsive",
        label: { en: "Yes — Awake / Responding", ar: "نعم — واعٍ / يستجيب" },
        icon: "✅",
        color: "green",
      },
      {
        value: "unresponsive",
        label: {
          en: "No — Unconscious / Not responding",
          ar: "لا — فاقد الوعي / لا يستجيب",
        },
        icon: "🚨",
        color: "red",
      },
    ],
  },

  BREATHING: {
    id: "BREATHING",
    title: {
      en: "Is the person breathing?",
      ar: "هل الشخص يتنفس؟",
    },
    subtitle: {
      en: "Look at their chest for movement, listen and feel for breath near their mouth.",
      ar: "انظر إلى صدرهم بحثاً عن حركة، استمع واشعر بالنفس قرب فمهم.",
    },
    icon: "💨",
    options: [
      {
        value: "normal",
        label: { en: "Yes — Breathing normally", ar: "نعم — يتنفس بشكل طبيعي" },
        icon: "✅",
        color: "green",
      },
      {
        value: "abnormal",
        label: {
          en: "Partially — Struggling / Gasping",
          ar: "جزئياً — يعاني / يلهث",
        },
        icon: "⚠️",
        color: "amber",
      },
      {
        value: "not_breathing",
        label: { en: "No — Not breathing at all", ar: "لا — لا يتنفس إطلاقاً" },
        icon: "🚨",
        color: "red",
      },
    ],
  },

  BLEEDING: {
    id: "BLEEDING",
    title: {
      en: "Is there visible bleeding?",
      ar: "هل يوجد نزيف مرئي؟",
    },
    subtitle: {
      en: "Check the entire body, especially head, chest, and limbs for blood.",
      ar: "افحص الجسم بالكامل، خاصة الرأس والصدر والأطراف بحثاً عن دم.",
    },
    icon: "🩸",
    options: [
      {
        value: "severe",
        label: {
          en: "Yes — Heavy / Spurting blood",
          ar: "نعم — نزيف شديد / دم يتدفق",
        },
        icon: "🚨",
        color: "red",
      },
      {
        value: "moderate",
        label: {
          en: "Some — Moderate bleeding",
          ar: "بعض — نزيف متوسط",
        },
        icon: "⚠️",
        color: "amber",
      },
      {
        value: "none",
        label: {
          en: "No — No visible bleeding",
          ar: "لا — لا يوجد نزيف مرئي",
        },
        icon: "✅",
        color: "green",
      },
    ],
  },

  TRAUMA_TYPE: {
    id: "TRAUMA_TYPE",
    title: {
      en: "What type of injury is visible?",
      ar: "ما نوع الإصابة المرئية؟",
    },
    subtitle: {
      en: "Select all that apply. Look carefully at the injured area.",
      ar: "اختر كل ما ينطبق. انظر بعناية إلى المنطقة المصابة.",
    },
    icon: "🩹",
    multiSelect: true,
    options: [
      {
        value: "burns",
        label: { en: "Burns (fire, chemical, electrical)", ar: "حروق (نار، كيميائية، كهربائية)" },
        icon: "🔥",
        color: "red",
      },
      {
        value: "shrapnel",
        label: { en: "Shrapnel / Embedded objects", ar: "شظايا / أجسام مغروسة" },
        icon: "💥",
        color: "red",
      },
      {
        value: "fracture",
        label: { en: "Broken bone / Deformity", ar: "كسر في العظم / تشوه" },
        icon: "🦴",
        color: "amber",
      },
      {
        value: "head_injury",
        label: { en: "Head / Neck injury", ar: "إصابة في الرأس / الرقبة" },
        icon: "🤕",
        color: "red",
      },
      {
        value: "chest_injury",
        label: { en: "Chest / Abdominal injury", ar: "إصابة في الصدر / البطن" },
        icon: "💔",
        color: "red",
      },
      {
        value: "crush_injury",
        label: { en: "Crush injury (under rubble)", ar: "إصابة سحق (تحت الأنقاض)" },
        icon: "🏚️",
        color: "red",
      },
      {
        value: "wound",
        label: { en: "Open wound / Laceration", ar: "جرح مفتوح / تمزق" },
        icon: "🩹",
        color: "amber",
      },
      {
        value: "other",
        label: { en: "Other / Not sure", ar: "أخرى / غير متأكد" },
        icon: "❓",
        color: "blue",
      },
    ],
  },
};
