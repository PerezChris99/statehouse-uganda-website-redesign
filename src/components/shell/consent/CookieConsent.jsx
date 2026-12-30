import { useState } from "react";
import { usePrefs } from "../../../store.js";

export function CookieConsent(){
 const choice=usePrefs(s=>s.cookieChoice);
 const preferences=usePrefs(s=>s.cookiePreferences);
 const setChoice=usePrefs(s=>s.setCookieChoice);
 const[manage,setManage]=useState(false);
 const[draft,setDraft]=useState(preferences);
 if(choice&&!manage)return null;
 const essential={necessary:true,analytics:false,marketing:false};
 const save=(kind,prefs)=>{setChoice(kind,prefs);setManage(false);};
 return <>
  {!choice&&!manage&&<section className="cookie-banner" aria-labelledby="cookie-title">
   <div><strong id="cookie-title">Privacy and cookies</strong><p>This prototype uses local browser storage for interface preferences. It does not load analytics or advertising trackers.</p></div>
   <div className="cookie-actions"><button type="button" onClick={()=>save("all",{necessary:true,analytics:true,marketing:true})}>Accept all</button><button type="button" onClick={()=>save("essential",essential)}>Essential only</button><button type="button" onClick={()=>{setDraft(preferences);setManage(true);}}>Manage</button></div>
  </section>}
  {manage&&<div className="consent-backdrop"><section className="consent-dialog" role="dialog" aria-modal="true" aria-labelledby="consent-title">
   <h2 id="consent-title">Manage privacy preferences</h2><p>No analytics or marketing scripts are connected. Optional choices below do not activate tracking in this prototype.</p>
   <label><input type="checkbox" checked disabled/> Necessary local storage (always active)</label>
   <label><input type="checkbox" checked={draft.analytics} onChange={e=>setDraft(v=>({...v,analytics:e.target.checked}))}/> Analytics (not connected)</label>
   <label><input type="checkbox" checked={draft.marketing} onChange={e=>setDraft(v=>({...v,marketing:e.target.checked}))}/> Marketing (not connected)</label>
   <div className="cookie-actions"><button type="button" onClick={()=>save("custom",{...draft,necessary:true})}>Save preferences</button><button type="button" onClick={()=>save("essential",essential)}>Essential only</button></div>
  </section></div>}
 </>;
}