import type { Metadata } from "next";
import { MapPanel } from "@/components/map-panel";

const title = "Mamozai Interactive Map and Geographic Records";
const description = "Explore Kham Mamozai mapping with browser-only GeoJSON, KML or KMZ imports. Community-proposed boundaries are not official administrative boundaries.";
const shareImage = "/mamozai-hero.webp";

export const metadata: Metadata = {
  title,
  description,
  keywords: ["Mamozai map", "Kham Mamozai map", "Mamozai geography", "community map", "GeoJSON boundary"],
  alternates: { canonical: "/map/" },
  openGraph: { type: "website", title, description, url: "https://mamozai.com/map/", siteName: "Mamozai", images: [{ url: shareImage, width: 1160, height: 652, alt: "Illustrative highland landscape, not a verified view of Mamozai" }] },
  twitter: { card: "summary_large_image", title, description, images: [shareImage] },
};

export default function MapPage() {
  return (
    <main id="main-content">
      <header className="page-hero"><div className="page-hero-inner"><div className="eyebrow">Geography and regional profile</div><h1>Interactive Mamozai Map</h1><p className="lead">A map system prepared for verified geography, searchable location records and clear source notes.</p><span className="status-pill">No boundary data supplied</span></div></header>
      <div className="map-intro"><div className="map-disclaimer"><strong>Boundary status</strong><p>A user-drawn Mamozai boundary is a community-proposed reference, not an officially recognized administrative boundary. This map begins without a fabricated center, village, road or boundary.</p></div></div>
      <MapPanel />
    </main>
  );
}
