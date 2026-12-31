import { Link } from "react-router-dom";
import { heroSlides } from "../../data/heroSlides.js";

export function PageHeader({section,title,lead,breadcrumbs=[]}){
 const imageIndex = section.toLowerCase().includes("government") ? 3 : section.toLowerCase().includes("media") ? 5 : section.toLowerCase().includes("public") ? 2 : section.toLowerCase().includes("presidency") ? 1 : 0;
 const image = heroSlides[imageIndex];
 return <header className="page-header">
  <div className="page-header-photograph" aria-hidden="true"><img src={image.url} alt="" loading="eager" fetchPriority="high" decoding="async" /></div>
  <p className="page-header-credit"><a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">{image.caption}</a> · {image.credit} · <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{image.license}</a></p>
  <div className="container">
   <nav className="breadcrumbs" aria-label="Breadcrumb"><Link to="/">Home</Link>{breadcrumbs.map((crumb,index)=><span key={crumb}> / {crumb}</span>)}</nav>
   <span className="eyebrow">{section}</span>
   <h1>{title}</h1>
   {lead&&<p className="page-lead">{lead}</p>}
  </div>
 </header>;
}