import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import { usePrefs } from "./store.js";

const resources = {
 en:{translation:{
  concept:"Concept redesign — demonstration only. Not the official State House website.",
  home:"Home",search:"Search",contact:"Contact Us",media:"Media Centre",close:"Close",
  openMenu:"Open navigation",closeMenu:"Close navigation",skip:"Skip to main content",
  source:"Source",lastUpdated:"Last updated",language:"Language",mock:"Mock data — demonstration only",
  readMore:"Read more",explore:"Explore",officialSite:"Official State House website",
  translationPending:"This page has not yet been fully translated and reviewed in this language. The English source text is available below."
 }},
 lg:{translation:{
  concept:"Enteekateeka y’okulaga bwagazi. Si mukutu mutongole ogwa State House.",
  home:"Awaka",search:"Noonya",contact:"Tukwasaganye",media:"Eby'amawulire",close:"Ggalawo",
  openMenu:"Bikkula eby'okutambuliramu",closeMenu:"Ggalawo eby'okutambuliramu",skip:"Buuka ku bigambo ebikulu",
  source:"Ensibuko",lastUpdated:"Yasembayo okulongoosebwa",language:"Olulimi",mock:"Data ey’okulaga yokka",
  readMore:"Soma ebisingawo",explore:"Kebera",officialSite:"Omukutu omutongole ogwa State House",
  translationPending:"Olupapula luno terunnavvuunulwa era kukeberwa mu bujjuvu mu lulimi luno. Ebiwandiiko by’Olungereza biragiddwa wansi."
 }},
 sw:{translation:{
  concept:"Muundo wa mfano — kwa maonyesho pekee. Si tovuti rasmi ya State House.",
  home:"Nyumbani",search:"Tafuta",contact:"Wasiliana nasi",media:"Kituo cha Habari",close:"Funga",
  openMenu:"Fungua urambazaji",closeMenu:"Funga urambazaji",skip:"Ruka hadi maudhui makuu",
  source:"Chanzo",lastUpdated:"Ilisasishwa mwisho",language:"Lugha",mock:"Data ya mfano pekee",
  readMore:"Soma zaidi",explore:"Chunguza",officialSite:"Tovuti rasmi ya State House",
  translationPending:"Ukurasa huu bado haujatafsiriwa na kukaguliwa kikamilifu katika lugha hii. Maandishi ya Kiingereza yanaonyeshwa hapa chini."
 }}
};

i18n.use(initReactI18next).init({
 resources,
 lng:usePrefs.getState().language,
 fallbackLng:false,
 interpolation:{escapeValue:false},
 returnNull:false,
 returnEmptyString:false
});
usePrefs.subscribe((state)=>{if(i18n.language!==state.language)i18n.changeLanguage(state.language);});
export default i18n;