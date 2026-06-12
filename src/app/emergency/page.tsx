"use client";

import { useCallback, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  EmergencyProvider,
  useEmergency,
  useEmergencyDispatch,
} from "@/context/EmergencyContext";
import DisclaimerBanner from "@/components/DisclaimerBanner";
import LanguageToggle from "@/components/LanguageToggle";
import ProgressBar from "@/components/ProgressBar";
import TriageQuestion from "@/components/TriageQuestion";
import AIGuidance from "@/components/AIGuidance";
import { TRIAGE_QUESTIONS } from "@/config/triage-questions";
import type {
  Language,
  ConsciousnessAnswer,
  BreathingAnswer,
  BleedingAnswer,
  TraumaType,
} from "@/types/emergency";

function EmergencyFlow() {
  const state = useEmergency();
  const dispatch = useEmergencyDispatch();
  const router = useRouter();

  // Persist language on mount
  useEffect(() => {
    const saved = localStorage.getItem("sanad-language") as Language | null;
    if (saved === "ar" || saved === "en") {
      dispatch({ type: "SET_LANGUAGE", payload: saved });
    }
  }, [dispatch]);

  // Fetch AI guidance when reaching the final step
  useEffect(() => {
    if (state.currentStep === "AI_GUIDANCE" && !state.aiResponse && !state.isLoading) {
      fetchGuidance();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.currentStep]);

  const fetchGuidance = useCallback(async () => {
    dispatch({ type: "SET_LOADING", payload: true });

    try {
      const response = await fetch("/api/triage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          consciousness: state.answers.consciousness,
          breathing: state.answers.breathing,
          bleeding: state.answers.bleeding,
          traumaTypes: state.answers.traumaTypes,
          language: state.language,
        }),
      });

      if (!response.ok) {
        const err = await response.json();
        throw new Error(err.error || "Failed to get guidance");
      }

      // Read the streaming response
      const reader = response.body?.getReader();
      if (!reader) throw new Error("No reader available");

      const decoder = new TextDecoder();
      let firstChunk = true;

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        const text = decoder.decode(value, { stream: true });
        if (firstChunk) {
          dispatch({ type: "SET_AI_RESPONSE", payload: text });
          firstChunk = false;
        } else {
          dispatch({ type: "APPEND_AI_RESPONSE", payload: text });
        }
      }

      dispatch({ type: "SET_LOADING", payload: false });
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : "Something went wrong";
      dispatch({ type: "SET_ERROR", payload: message });
      
      // Provide fallback instructions when API fails
      const fallback = state.language === "en"
        ? getFallbackInstructionsEN(state.answers)
        : getFallbackInstructionsAR(state.answers);
      dispatch({ type: "SET_AI_RESPONSE", payload: fallback });
    }
  }, [state.answers, state.language, dispatch]);

  const handleLanguageToggle = (lang: Language) => {
    dispatch({ type: "SET_LANGUAGE", payload: lang });
    localStorage.setItem("sanad-language", lang);
  };

  const handleRestart = () => {
    dispatch({ type: "RESET" });
  };

  const handleGoBack = () => {
    router.push("/");
  };

  // Render the current step
  const renderCurrentStep = () => {
    if (state.currentStep === "AI_GUIDANCE") {
      return (
        <AIGuidance
          response={state.aiResponse}
          isLoading={state.isLoading}
          language={state.language}
          onRestart={handleRestart}
        />
      );
    }

    const questionConfig = TRIAGE_QUESTIONS[state.currentStep];
    if (!questionConfig) return null;

    const handleAnswer = (value: string | string[]) => {
      switch (state.currentStep) {
        case "CONSCIOUSNESS":
          dispatch({
            type: "ANSWER_CONSCIOUSNESS",
            payload: value as ConsciousnessAnswer,
          });
          break;
        case "BREATHING":
          dispatch({
            type: "ANSWER_BREATHING",
            payload: value as BreathingAnswer,
          });
          break;
        case "BLEEDING":
          dispatch({
            type: "ANSWER_BLEEDING",
            payload: value as BleedingAnswer,
          });
          break;
        case "TRAUMA_TYPE":
          dispatch({
            type: "ANSWER_TRAUMA",
            payload: value as TraumaType[],
          });
          break;
      }
    };

    return (
      <TriageQuestion
        key={state.currentStep}
        title={questionConfig.title[state.language]}
        subtitle={questionConfig.subtitle[state.language]}
        icon={questionConfig.icon}
        options={questionConfig.options.map((opt) => ({
          value: opt.value,
          label: opt.label[state.language],
          icon: opt.icon,
          color: opt.color,
        }))}
        multiSelect={questionConfig.multiSelect}
        language={state.language}
        onAnswer={handleAnswer}
      />
    );
  };

  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <DisclaimerBanner language={state.language} />

      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-border/50">
        <button
          onClick={handleGoBack}
          className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
          aria-label="Go back"
        >
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M9.707 16.707a1 1 0 01-1.414 0l-6-6a1 1 0 010-1.414l6-6a1 1 0 011.414 1.414L5.414 9H17a1 1 0 110 2H5.414l4.293 4.293a1 1 0 010 1.414z"
              clipRule="evenodd"
            />
          </svg>
          <span className="text-sm font-medium">
            {state.language === "en" ? "Exit" : "خروج"}
          </span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded-md bg-emergency-red/20 flex items-center justify-center">
            <svg className="w-4 h-4 text-emergency-red" viewBox="0 0 24 24" fill="currentColor">
              <path d="M9 2h6v7h7v6h-7v7H9v-7H2V9h7V2z" />
            </svg>
          </div>
          <span className="text-sm font-bold text-text-primary">
            Sanad<span className="text-emergency-red">AI</span>
          </span>
        </div>

        <LanguageToggle
          language={state.language}
          onToggle={handleLanguageToggle}
        />
      </header>

      {/* Progress bar */}
      <ProgressBar currentStep={state.currentStep} language={state.language} />

      {/* Step content */}
      <main className="flex-1 flex flex-col items-center justify-center py-6">
        {renderCurrentStep()}
      </main>

      {/* Error display */}
      {state.error && (
        <div className="fixed bottom-4 left-4 right-4 p-4 rounded-xl bg-emergency-red/20 border border-emergency-red/30 animate-slide-in">
          <p className="text-sm text-emergency-red text-center">
            {state.error}
          </p>
        </div>
      )}
    </div>
  );
}

// Fallback instructions when the AI API is unavailable
function getFallbackInstructionsEN(answers: Record<string, unknown>): string {
  const lines: string[] = [];
  lines.push("## Emergency First-Aid Steps\n");
  lines.push("**⚠️ AI service is currently unavailable. Here are general first-aid guidelines:**\n");

  if (answers.consciousness === "unresponsive" && answers.breathing === "not_breathing") {
    lines.push("**🚨 CRITICAL — Begin CPR Immediately:**\n");
    lines.push("1. Place the person on a hard, flat surface on their back");
    lines.push("2. Place the heel of your hand on the center of their chest");
    lines.push("3. Place your other hand on top and interlock fingers");
    lines.push("4. Push hard and fast — at least 2 inches deep, 100-120 pushes per minute");
    lines.push("5. Keep going until help arrives or the person starts breathing");
    lines.push("6. If you can, give 2 rescue breaths after every 30 compressions");
  } else if (answers.bleeding === "severe") {
    lines.push("**🩸 For Severe Bleeding:**\n");
    lines.push("1. Apply firm pressure using a clean cloth, t-shirt, or towel");
    lines.push("2. Do NOT remove the cloth — add more layers on top if blood soaks through");
    lines.push("3. If on a limb, elevate it above the heart level");
    lines.push("4. If bleeding won't stop, tie a belt or strip of cloth tightly above the wound (tourniquet)");
    lines.push("5. Note the time you applied the tourniquet");
  } else {
    lines.push("1. Keep the person still and calm");
    lines.push("2. Do not move them unless they are in immediate danger");
    lines.push("3. Keep them warm with blankets or clothing");
    lines.push("4. Monitor their breathing and consciousness");
    lines.push("5. Stay with them until help arrives");
  }

  lines.push("\n**You're doing great. Stay calm. Help is coming.**");
  lines.push("\n📞 **Call 140 (Red Cross) as soon as possible.**");
  return lines.join("\n");
}

function getFallbackInstructionsAR(answers: Record<string, unknown>): string {
  const lines: string[] = [];
  lines.push("## خطوات الإسعافات الأولية\n");
  lines.push("**⚠️ خدمة الذكاء الاصطناعي غير متاحة حالياً. إليك إرشادات عامة:**\n");

  if (answers.consciousness === "unresponsive" && answers.breathing === "not_breathing") {
    lines.push("**🚨 حرج — ابدأ الإنعاش القلبي الرئوي فوراً:**\n");
    lines.push("1. ضع الشخص على سطح صلب ومسطح على ظهره");
    lines.push("2. ضع كعب يدك على منتصف صدره");
    lines.push("3. ضع يدك الأخرى فوقها وشابك الأصابع");
    lines.push("4. اضغط بقوة وسرعة — بعمق 5 سم على الأقل، 100-120 ضغطة في الدقيقة");
    lines.push("5. استمر حتى وصول المساعدة أو بدء الشخص بالتنفس");
  } else if (answers.bleeding === "severe") {
    lines.push("**🩸 للنزيف الشديد:**\n");
    lines.push("1. اضغط بقوة باستخدام قماش نظيف أو قميص أو منشفة");
    lines.push("2. لا تزل القماش — أضف طبقات فوقه إذا تشرب بالدم");
    lines.push("3. إذا كان على طرف، ارفعه فوق مستوى القلب");
    lines.push("4. إذا لم يتوقف النزيف، اربط حزاماً بإحكام فوق الجرح");
    lines.push("5. سجل الوقت الذي ربطت فيه الحزام");
  } else {
    lines.push("1. أبقِ الشخص ثابتاً وهادئاً");
    lines.push("2. لا تحركه إلا إذا كان في خطر مباشر");
    lines.push("3. أبقه دافئاً بالبطانيات أو الملابس");
    lines.push("4. راقب تنفسه ووعيه");
    lines.push("5. ابقَ معه حتى وصول المساعدة");
  }

  lines.push("\n**أنت تقوم بعمل رائع. ابقَ هادئاً. المساعدة قادمة.**");
  lines.push("\n📞 **اتصل بـ 140 (الصليب الأحمر) في أقرب وقت.**");
  return lines.join("\n");
}

export default function EmergencyPage() {
  return (
    <EmergencyProvider>
      <EmergencyFlow />
    </EmergencyProvider>
  );
}
