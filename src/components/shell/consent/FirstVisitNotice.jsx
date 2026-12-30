import { useEffect, useRef, useState } from "react";
const KEY="state-house-concept-notice-seen";
export function FirstVisitNotice(){
 const[open,setOpen]=useState(false);
 const continueRef=useRef(null);
 useEffect(()=>{try{setOpen(window.localStorage.getItem(KEY)!=="yes");}catch{setOpen(true);}},[]);
 const acknowledge=()=>{try{window.localStorage.setItem(KEY,"yes");}catch{/* Session-only acknowledgement. */}setOpen(false);};
 if(!open)return null;
 return <div className="concept-notice-backdrop"><section className="concept-notice-dialog" role="dialog" aria-modal="true" aria-labelledby="concept-notice-title">
  <span className="eyebrow">IMPORTANT PROJECT NOTICE</span><h2 id="concept-notice-title">An independent concept — not an official government website.</h2>
  <p>This demonstration is not commissioned, operated, affiliated with or endorsed by State House, the Presidency or the Government of Uganda.</p>
  <p>It does not provide government services. Do not enter National Identification Numbers, passwords, financial details or other personal information.</p>
  <p>Official records and services remain on their original government channels.</p>
  <button ref={continueRef} className="button button-primary" type="button" onClick={acknowledge}>Continue to the demonstration</button>
 </section></div>;
}