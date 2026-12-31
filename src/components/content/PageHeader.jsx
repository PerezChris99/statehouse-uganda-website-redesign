import { Link, useLocation } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import { heroSlides } from "../../data/heroSlides.js";
import { pageHeroPhotos, pageHeroPhotoByRoute } from "../../data/pageHeroPhotos.js";
import {
  fallbackToOriginalImage,
  optimizedHeroImageProps
} from "../media/optimizedHeroImage.js";

const slideById = Object.fromEntries(heroSlides.map((slide) => [slide.id, slide]));
const slidePhotoByRoute = {
  "/the-presidency": "president-museveni-eddy-kenzo",
  "/the-state-house": "state-house-nakasero-01",
  "/the-state-house/overview": "state-house-nakasero-02",
  "/the-state-house/history": "state-house-nakasero-03",
  "/the-state-house/past-presidents": "president-museveni-hamid-ansari-meeting",
  "/the-state-house/administration": "third-south-summit-uganda",
  "/the-president": "president-museveni-eddy-kenzo",
  "/the-vice-president": "president-museveni-hamid-ansari-meeting",
  "/the-first-lady": "state-house-entebbe-luncheon",
  "/the-government/executive": "third-south-summit-uganda",
  "/media-centre/photos": "state-house-nakasero-01",
  "/media-centre/videos": "state-house-entebbe-luncheon"
};

function resolvePageHero(pathname, section) {
  const normalizedPath = pathname.replace(/\/+$/, "") || "/";
  const exactPagePhoto = pageHeroPhotoByRoute[normalizedPath];
  if (exactPagePhoto && pageHeroPhotos[exactPagePhoto]) return pageHeroPhotos[exactPagePhoto];

  const matchingSlideRoute = Object.keys(slidePhotoByRoute)
    .filter((path) => normalizedPath === path || normalizedPath.startsWith(path + "/"))
    .sort((a, b) => b.length - a.length)[0];
  if (matchingSlideRoute) {
    const slide = slideById[slidePhotoByRoute[matchingSlideRoute]];
    if (slide) return slide;
  }

  const matchingPageRoute = Object.keys(pageHeroPhotoByRoute)
    .filter((path) => normalizedPath === path || normalizedPath.startsWith(path + "/"))
    .sort((a, b) => b.length - a.length)[0];
  if (matchingPageRoute) return pageHeroPhotos[pageHeroPhotoByRoute[matchingPageRoute]];

  const lowerSection = section.toLowerCase();
  if (lowerSection.includes("government")) return pageHeroPhotos.parliament;
  if (lowerSection.includes("media")) return pageHeroPhotos.mediaPress;
  if (lowerSection.includes("public")) return pageHeroPhotos.schools;
  if (lowerSection.includes("direction")) return pageHeroPhotos.coffeeFarmers;
  if (lowerSection.includes("presidency")) return slideById["president-museveni-eddy-kenzo"];
  return slideById["state-house-nakasero-01"];
}

export function PageHeader({ section, title, lead, breadcrumbs = [] }) {
  const { pathname } = useLocation();
  const image = resolvePageHero(pathname, section);
  const [imageLoaded, setImageLoaded] = useState(false);
  const imageRef = useRef(null);

  useEffect(() => {
    const imageElement = imageRef.current;
    setImageLoaded(Boolean(imageElement?.complete && imageElement.naturalWidth > 0));
  }, [image.url]);

  const optimizedProps = optimizedHeroImageProps(image.url, { sizes: "100vw", width: 1280, quality: 76 });

  return (
    <header className="page-header" data-page-hero={pathname}>
      <div className={"page-header-photograph " + (imageLoaded ? "is-loaded" : "")} aria-hidden="true">
        <img
          ref={imageRef}
          {...optimizedProps}
          alt=""
          width={image.width || 1600}
          height={image.height || 1000}
          loading="eager"
          fetchPriority="high"
          decoding="async"
          onLoad={() => setImageLoaded(true)}
          onError={(event) => {
            if (!fallbackToOriginalImage(event, image.url)) setImageLoaded(false);
          }}
        />
      </div>
      <p className="page-header-credit">
        <a href={image.sourceUrl} target="_blank" rel="noopener noreferrer">{image.caption}</a>
        {" · "}{image.credit}{" · "}
        <a href={image.licenseUrl} target="_blank" rel="noopener noreferrer">{image.license}</a>
      </p>
      <div className="container">
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link to="/">Home</Link>
          {breadcrumbs.map((crumb) => <span key={crumb}> / {crumb}</span>)}
        </nav>
        <span className="eyebrow">{section}</span>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
    </header>
  );
}
