import { Link } from "react-router-dom";

export function PageHeader({section,title,lead,breadcrumbs=[]}){
 return <header className="page-header">
  <div className="container">
   <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{breadcrumbs.map((crumb,index)=><span key={crumb}> / {crumb}</span>)}</nav>
   <span className="eyebrow">{section}</span>
   <h1>{title}</h1>
   {lead&&<p className="page-lead">{lead}</p>}
  </div>
 </header>;
}