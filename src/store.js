import { create } from "zustand";
import { persist } from "zustand/middleware";

const clampScale = (value) => Number(Math.min(1.25, Math.max(0.9, Number(value) || 1)).toFixed(2));

export const usePrefs = create(persist((set) => ({
  language: "en",
  scale: 1,
  contrast: false,
  underline: false,
  pauseMotion: false,
  saved: [],
  cookieChoice: null,
  cookieChoiceAt: null,
  cookiePreferences: { necessary: true, analytics: false, marketing: false },
  setLanguage: (language) => set({ language: ["en", "lg", "sw"].includes(language) ? language : "en" }),
  setScale: (scale) => set({ scale: clampScale(scale) }),
  toggleContrast: () => set((state) => ({ contrast: !state.contrast })),
  toggleUnderline: () => set((state) => ({ underline: !state.underline })),
  togglePauseMotion: () => set((state) => ({ pauseMotion: !state.pauseMotion })),
  resetDisplayPreferences: () => set({ scale: 1, contrast: false, underline: false, pauseMotion: false }),
  toggleSaved: (item) => set((state) => ({
    saved: state.saved.some((saved) => saved.path === item.path)
      ? state.saved.filter((saved) => saved.path !== item.path)
      : [...state.saved, item]
  })),
  setCookieChoice: (cookieChoice, cookiePreferences) => set({
    cookieChoice,
    cookiePreferences,
    cookieChoiceAt: Date.now()
  }),
  clearCookieChoice: () => set({
    cookieChoice: null,
    cookieChoiceAt: null,
    cookiePreferences: { necessary: true, analytics: false, marketing: false }
  })
}), {
  name: "state-house-concept-preferences",
  skipHydration: true,
  partialize: (state) => ({
    language: state.language,
    scale: state.scale,
    contrast: state.contrast,
    underline: state.underline,
    pauseMotion: state.pauseMotion,
    saved: state.saved,
    cookieChoice: state.cookieChoice,
    cookieChoiceAt: state.cookieChoiceAt,
    cookiePreferences: state.cookiePreferences
  }),
  merge: (persistedState, currentState) => {
    const persisted = persistedState && typeof persistedState === "object" ? persistedState : {};
    const safePreferences = { ...persisted };
    delete safePreferences.theme;
    return {
      ...currentState,
      ...safePreferences,
      language: ["en", "lg", "sw"].includes(persisted.language) ? persisted.language : "en",
      scale: clampScale(persisted.scale),
      contrast: Boolean(persisted.contrast),
      underline: Boolean(persisted.underline),
      pauseMotion: Boolean(persisted.pauseMotion),
      saved: Array.isArray(persisted.saved) ? persisted.saved : []
    };
  }
}));