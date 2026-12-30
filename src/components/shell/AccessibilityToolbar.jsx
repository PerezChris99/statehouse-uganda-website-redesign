import { useState } from "react";
import { Accessibility, X } from "lucide-react";
import { usePrefs } from "../../store.js";

export function AccessibilityToolbar(){
 const[open,setOpen]=useState(false);
 const scale=usePrefs(s=>s.scale),setScale=usePrefs(s=>s.setScale);
 const contrast=usePrefs(s=>s.contrast),toggleContrast=usePrefs(s=>s.toggleContrast);
 const underline=usePrefs(s=>s.underline),toggleUnderline=usePrefs(s=>s.toggleUnderline);
 return <div className="accessibility-toolbar">
  <button className="accessibility-launch" type="button" aria-label="Accessibility preferences" aria-expanded={open} aria-controls="accessibility-panel" onClick={()=>setOpen(v=>!v)}><Accessibility/></button>
  {open&&<section id="accessibility-panel" className="accessibility-panel" aria-label="Accessibility preferences">
   <div className="panel-heading"><h2>Display preferences</h2><button className="icon-button" type="button" onClick={()=>setOpen(false)} aria-label="Close accessibility preferences"><X/></button></div>
   <div className="preference-row"><span>Text size</span><button type="button" onClick={()=>setScale(scale-.05)} aria-label="Decrease text size">A−</button><button type="button" onClick={()=>setScale(1)} aria-label="Reset text size">A</button><button type="button" onClick={()=>setScale(scale+.05)} aria-label="Increase text size">A+</button></div>
   <label><input type="checkbox" checked={contrast} onChange={toggleContrast}/> High contrast</label>
   <label><input type="checkbox" checked={underline} onChange={toggleUnderline}/> Underline links</label>
  </section>}
 </div>;
}