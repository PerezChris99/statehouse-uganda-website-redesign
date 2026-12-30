import { useEffect, useRef, useState } from "react";
import { usePrefs } from "../../../store.js";

export function CookieConsent(){
 const choice=usePrefs(s=>s.cookieChoice);
 const preferences=usePrefs(s=>s.cookiePreferences);
 const choiceAt=usePrefs(s=>s.cookieChoiceAt);
 const clearChoice=usePrefs(s=>s.clearCookieChoice);
 const setChoice=usePrefs(s=>s.setCookieChoice);
 const[manage,setManage]=useState(false);
 const[draft,setDraft]=useState(preferences);
 const manageTrigger=useRef(null);
 const firstDialogControl=useRef(null);
 useEffect(()=>{
  if(choice&&choiceAt&&Date.now()-choiceAt>365*24*60*60*1000)clearChoice();
 },[choice,choiceAt,clearChoice]);
 useEffect(()=>{
  if(manage)firstDialogControl.current?.focus();
  else manageTrigger.current?.focus();
 },[manage]);
 if(choice&&!manage)return <button className="cookie-settings-trigger" type="button" onClick={()=>{setDraft(preferences);setManage(true);}}>Cookie settings</button>;
 const essential={necessary:true,analytics:false,marketing:false};
 const save=(kind,prefs)=>{setChoice(kind,prefs);setManage(false);};
 const onDialogKeyDown=(event)=>{
  if(event.key==="Escape"){setManage(false);return;}
  if(event.key!=="Tab")return;
  const nodes=event.currentTarget.querySelectorAll('button:not([disabled]),input:not([disabled]),a[href],[tabindex]:not([tabindex="-1"])');
  const first=nodes[0],last=nodes[nodes.length-1];
  if(event.shiftKey&&document.activeElement===first){event.preventDefault();last?.focus();}
  else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first?.focus();}
 };
 return <>
  {(!choice||(choiceAt&&Date.now()-choiceAt>365*24*60*60*1000))&&!manage&&<section className="cookie-banner" aria-labelledby="cookie-title">
   <div><h2 id="cookie-title">Privacy and cookies</h2><p>This prototype uses local browser storage for interface preferences. No analytics or advertising scripts are connected. Your choice is stored for up to 12 months.</p></div>
   <div className="cookie-actions"><button type="button" onClick={()=>save("all",{necessary:true,analytics:true,marketing:true})}>Accept all</button><button type="button" onClick={()=>save("essential",essential)}>Essential only</button><button ref={manageTrigger} type="button" onClick={()=>{setDraft(preferences);setManage(true);}}>Manage</button></div>
  </section>}
  {manage&&<div className="consent-backdrop"><section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title" onKeyDown={onDialogKeyDown}>
   <h2 id="consent-title">Manage privacy preferences</h2><p>No analytics or marketing scripts are connected. Optional choices below do not activate tracking in this prototype.</p>
   <label><input type="checkbox" checked disabled/> Necessary local storage (always active)</label>
   <label><input type="checkbox" checked={draft.analytics} onChange={e=>setDraft(v=>({...v,analytics:e.target.checked}))}/> Analytics (not connected)</label>
   <label><input type="checkbox" checked={draft.marketing} onChange={e=>setDraft(v=>({...v,marketing:e.target.checked}))}/> Marketing (not connected)</label>
   <div className="cookie-actions"><button ref={firstDialogControl} type="button" onClick={()=>save("custom",{...draft,necessary:true})}>Save preferences</button><button type="button" onClick={()=>save("essential",essential)}>Essential only</button></div>
  </section></div>}
 </>;
}