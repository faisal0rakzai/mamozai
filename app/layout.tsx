import type { Metadata } from "next";
import "./globals.css";
import "leaflet/dist/leaflet.css";
import { SiteShell } from "@/components/site-shell";

const origin = "https://mamozai.com";
const shareImage = "/mamozai-hero.webp";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: "Mamozai — One Identity. A Worldwide Community.", template: "%s" },
  description: "Preserving Mamozai heritage, connecting the worldwide community and documenting Kham Mamozai through sourced, community-led records.",
  keywords: ["Mamozai", "Mamozai heritage", "Kham Mamozai", "Mamozai community", "Mamozai worldwide"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Mamozai",
    title: "Mamozai — One Identity. A Worldwide Community.",
    description: "Preserving our heritage, connecting our people, documenting our homeland, and building opportunities for future generations.",
    url: origin,
    images: [{ url: shareImage, width: 1160, height: 652, alt: "Illustrative highland landscape, not a verified view of Mamozai" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mamozai — One Identity. A Worldwide Community.",
    description: "Preserving our heritage, connecting our people, documenting our homeland, and building opportunities for future generations.",
    images: [shareImage],
  },
  robots: { index: true, follow: true },
};

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Mamozai",
    url: origin,
    description: "A digital platform for Mamozai heritage, geography and worldwide community connection.",
    founder: { "@type": "Person", name: "Faisal Orakzai" },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Mamozai",
    url: origin,
    description: "One Identity. A Worldwide Community.",
    inLanguage: "en",
  },
];

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} />
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
