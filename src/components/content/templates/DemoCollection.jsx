import { useMemo } from "react";
import { useDemoResource } from "../../../hooks/useDemoResource.js";
import { CollectionTemplate, GalleryTemplate } from "./ContentTemplates.jsx";

export function DemoCollection({ endpoint, kind = "record", emptyTitle = "Verified records pending" }) {
  const { status, payload, error } = useDemoResource(endpoint);
  const items = useMemo(() => payload?.data?.items || [], [payload]);
  if (status === "loading" || status === "idle") return <p className="api-status" role="status">Loading demonstration records…</p>;
  if (status === "error") return <div className="api-status" role="status"><strong>Mock API not available in this environment.</strong><p>{error?.message || "The API service has not been configured."}</p><p>Static page information remains available. No official records are being invented.</p></div>;
  if (payload?.isDemo !== true) return <div className="api-status" role="alert">The API response did not contain the required demonstration marker.</div>;
  if (kind === "photo" || kind === "video") return <GalleryTemplate items={items} type={kind} />;
  return <CollectionTemplate items={items} kind={kind} />;
}