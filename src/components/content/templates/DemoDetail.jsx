import { useDemoResource } from "../../../hooks/useDemoResource.js";
import { ArticleTemplate, PastPresidentTemplate, BillTemplate, InitiativeTemplate } from "./ContentTemplates.jsx";

export function DemoDetail({endpoint,kind}){
 const {status,payload,error}=useDemoResource(endpoint);
 if(status==="loading"||status==="idle")return <p className="api-status" role="status">Loading demonstration record…</p>;
 const record=payload?.data?.item||payload?.data?.record||null;
 let template;
 if(kind==="article")template=<ArticleTemplate article={record}/>;
 else if(kind==="pastPresident")template=<PastPresidentTemplate record={record}/>;
 else if(kind==="bill")template=<BillTemplate record={record}/>;
 else template=<InitiativeTemplate record={record}/>;
 return <>{status==="error"&&<div className="api-status" role="status"><strong>Mock API unavailable or no verified record found.</strong><p>{error?.message||"The record is not available in this demonstration."}</p></div>}{template}</>;
}