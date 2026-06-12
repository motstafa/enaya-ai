export type Language = "ar" | "en";

export type TriageStep =
  | "CONSCIOUSNESS"
  | "BREATHING"
  | "BLEEDING"
  | "TRAUMA_TYPE"
  | "AI_GUIDANCE";

export type ConsciousnessAnswer = "responsive" | "unresponsive";
export type BreathingAnswer = "normal" | "abnormal" | "not_breathing";
export type BleedingAnswer = "severe" | "moderate" | "none";
export type TraumaType =
  | "burns"
  | "shrapnel"
  | "fracture"
  | "head_injury"
  | "chest_injury"
  | "crush_injury"
  | "wound"
  | "other";

export interface TriageAnswers {
  consciousness?: ConsciousnessAnswer;
  breathing?: BreathingAnswer;
  bleeding?: BleedingAnswer;
  traumaTypes?: TraumaType[];
}

export interface EmergencyState {
  currentStep: TriageStep;
  language: Language;
  answers: TriageAnswers;
  aiResponse: string;
  isLoading: boolean;
  error: string | null;
}

export type EmergencyAction =
  | { type: "SET_LANGUAGE"; payload: Language }
  | { type: "ANSWER_CONSCIOUSNESS"; payload: ConsciousnessAnswer }
  | { type: "ANSWER_BREATHING"; payload: BreathingAnswer }
  | { type: "ANSWER_BLEEDING"; payload: BleedingAnswer }
  | { type: "ANSWER_TRAUMA"; payload: TraumaType[] }
  | { type: "SET_LOADING"; payload: boolean }
  | { type: "SET_AI_RESPONSE"; payload: string }
  | { type: "APPEND_AI_RESPONSE"; payload: string }
  | { type: "SET_ERROR"; payload: string }
  | { type: "RESET" };

export interface TriageQuestionConfig {
  id: TriageStep;
  title: { en: string; ar: string };
  subtitle: { en: string; ar: string };
  icon: string;
  options: {
    value: string;
    label: { en: string; ar: string };
    icon: string;
    color: "red" | "green" | "amber" | "blue";
  }[];
  multiSelect?: boolean;
}
