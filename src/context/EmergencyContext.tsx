"use client";

import {
  createContext,
  useContext,
  useReducer,
  type ReactNode,
  type Dispatch,
} from "react";
import type { EmergencyState, EmergencyAction } from "@/types/emergency";

const initialState: EmergencyState = {
  currentStep: "CONSCIOUSNESS",
  language: "en",
  answers: {},
  aiResponse: "",
  isLoading: false,
  error: null,
};

function emergencyReducer(
  state: EmergencyState,
  action: EmergencyAction
): EmergencyState {
  switch (action.type) {
    case "SET_LANGUAGE":
      return { ...state, language: action.payload };

    case "ANSWER_CONSCIOUSNESS":
      return {
        ...state,
        answers: { ...state.answers, consciousness: action.payload },
        currentStep: "BREATHING",
      };

    case "ANSWER_BREATHING":
      return {
        ...state,
        answers: { ...state.answers, breathing: action.payload },
        currentStep: "BLEEDING",
      };

    case "ANSWER_BLEEDING":
      return {
        ...state,
        answers: { ...state.answers, bleeding: action.payload },
        currentStep: "TRAUMA_TYPE",
      };

    case "ANSWER_TRAUMA":
      return {
        ...state,
        answers: { ...state.answers, traumaTypes: action.payload },
        currentStep: "AI_GUIDANCE",
      };

    case "SET_LOADING":
      return { ...state, isLoading: action.payload };

    case "SET_AI_RESPONSE":
      return { ...state, aiResponse: action.payload, isLoading: false };

    case "APPEND_AI_RESPONSE":
      return { ...state, aiResponse: state.aiResponse + action.payload };

    case "SET_ERROR":
      return { ...state, error: action.payload, isLoading: false };

    case "RESET":
      return { ...initialState, language: state.language };

    default:
      return state;
  }
}

const EmergencyContext = createContext<EmergencyState>(initialState);
const EmergencyDispatchContext = createContext<Dispatch<EmergencyAction>>(
  () => {}
);

export function EmergencyProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(emergencyReducer, initialState);

  return (
    <EmergencyContext.Provider value={state}>
      <EmergencyDispatchContext.Provider value={dispatch}>
        {children}
      </EmergencyDispatchContext.Provider>
    </EmergencyContext.Provider>
  );
}

export function useEmergency() {
  return useContext(EmergencyContext);
}

export function useEmergencyDispatch() {
  return useContext(EmergencyDispatchContext);
}
