import type { Metadata } from "next";
import type { ContentPage } from "@/content/pages";

const shareImage = "/mamozai-hero.webp";
const shareImageAlt = "Illustrative highland landscape, not a verified view of Mamozai";

export function contentMetadata(page: ContentPage): Metadata {
  return {
    title: page.title,
    description: page.description,
    keywords: page.keywords,
    alternates: { canonical: `/${page.slug}/` },
    openGraph: {
      type: "website",
      title: page.title,
      description: page.description,
      url: `https://mamozai.com/${page.slug}/`,
      siteName: "Mamozai",
      images: [{ url: shareImage, width: 1160, height: 652, alt: shareImageAlt }],
    },
    twitter: { card: "summary_large_image", title: page.title, description: page.description, images: [shareImage] },
  };
}
