import { create } from "zustand";
import { persist } from "zustand/middleware";

export const usePrefs = create(persist((set) => ({
  theme:"system",
  language:"en",
  scale:1,
  contrast:false,
  underline:false,
  saved:[],
  cookieChoice:null,
  cookieChoiceAt:null,
  cookiePreferences:{necessary:true,analytics:false,marketing:false},
  setTheme:(theme)=>set({theme}),
  setLanguage:(language)=>set({language}),
  setScale:(scale)=>set({scale:Number(Math.min(1.25,Math.max(0.9,scale)).toFixed(2))}),
  toggleContrast:()=>set((state)=>({contrast:!state.contrast})),
  toggleUnderline:()=>set((state)=>({underline:!state.underline})),
  toggleSaved:(item)=>set((state)=>({saved:state.saved.some((saved)=>saved.path===item.path)?state.saved.filter((saved)=>saved.path!==item.path):[...state.saved,item]})),
  setCookieChoice:(cookieChoice,cookiePreferences)=>set({cookieChoice,cookiePreferences,cookieChoiceAt:Date.now()}),
  clearCookieChoice:()=>set({cookieChoice:null,cookieChoiceAt:null,cookiePreferences:{necessary:true,analytics:false,marketing:false}})
}),{
  name:"state-house-concept-preferences",
  skipHydration:true,
  partialize:(state)=>({
    theme:state.theme,language:state.language,scale:state.scale,
    contrast:state.contrast,underline:state.underline,saved:state.saved,
    cookieChoice:state.cookieChoice,cookieChoiceAt:state.cookieChoiceAt,cookiePreferences:state.cookiePreferences
  })
}));