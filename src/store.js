import { create } from "zustand";
import { persist } from "zustand/middleware";

const isTheme = (value) => value === "light" || value === "dark" || value === "system";
const clampScale = (value) => Number(Math.min(1.25, Math.max(0.9, Number(value) || 1)).toFixed(2));

export const usePrefs = create(persist((set) => ({
  theme: "system",
  language: "en",
  scale: 1,
  contrast: false,
  underline: false,
  saved: [],
  cookieChoice: null,
  cookieChoiceAt: null,
  cookiePreferences: { necessary: true, analytics: false, marketing: false },
  setTheme: (theme) => set({ theme: isTheme(theme) ? theme : "system" }),
  setLanguage: (language) => set({ language: ["en", "lg", "sw"].includes(language) ? language : "en" }),
  setScale: (scale) => set({ scale: clampScale(scale) }),
  toggleContrast: () => set((state) => ({ contrast: !state.contrast })),
  toggleUnderline: () => set((state) => ({ underline: !state.underline })),
  resetDisplayPreferences: () => set({ theme: "system", scale: 1, contrast: false, underline: false }),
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
    theme: state.theme,
    language: state.language,
    scale: state.scale,
    contrast: state.contrast,
    underline: state.underline,
    saved: state.saved,
    cookieChoice: state.cookieChoice,
    cookieChoiceAt: state.cookieChoiceAt,
    cookiePreferences: state.cookiePreferences
  }),
  merge: (persistedState, currentState) => {
    const persisted = persistedState && typeof persistedState === "object" ? persistedState : {};
    return {
      ...currentState,
      ...persisted,
      theme: isTheme(persisted.theme) ? persisted.theme : "system",
      language: ["en", "lg", "sw"].includes(persisted.language) ? persisted.language : "en",
      scale: clampScale(persisted.scale),
      contrast: Boolean(persisted.contrast),
      underline: Boolean(persisted.underline),
      saved: Array.isArray(persisted.saved) ? persisted.saved : []
    };
  }
}));