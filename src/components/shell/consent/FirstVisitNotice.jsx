import { useEffect, useRef, useState } from "react";
const KEY="state-house-concept-notice-seen";
export function FirstVisitNotice(){
 const[open,setOpen]=useState(false);
 const continueRef=useRef(null);
 const wasOpen=useRef(false);
 useEffect(()=>{
  try{setOpen(window.localStorage.getItem(KEY)!=="yes");}
  catch{setOpen(true);}
 },[]);
 useEffect(()=>{
  if(open){
   wasOpen.current=true;
   continueRef.current?.focus();
  }else if(wasOpen.current){
   document.getElementById("main-content")?.focus();
  }
 },[open]);
 const acknowledge=()=>{
  try{window.localStorage.setItem(KEY,"yes");}catch{/* Session-only acknowledgement. */}
  setOpen(false);
 };
 const trapFocus=(event)=>{
  if(event.key!=="Tab")return;
  event.preventDefault();
  continueRef.current?.focus();
 };
 if(!open)return null;
 return <div className="concept-notice-backdrop"><section className="concept-notice-dialog" role="dialog" aria-modal="true" aria-labelledby="concept-notice-title" onKeyDown={trapFocus}>
  <span className="eyebrow">IMPORTANT PROJECT NOTICE</span><h2 id="concept-notice-title">An independent concept — not an official government website.</h2>
  <p>This demonstration is not commissioned, operated, affiliated with or endorsed by State House, the Presidency or the Government of Uganda.</p>
  <p>It does not provide government services. Do not enter National Identification Numbers, passwords, financial details or other personal information.</p>
  <p>Official records and services remain on their original government channels.</p>
  <button ref={continueRef} className="button button-primary" type="button" onClick={acknowledge}>Continue to the demonstration</button>
 </section></div>;
}