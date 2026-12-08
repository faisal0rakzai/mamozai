import type { Metadata } from "next";
import { pages } from "@/content/pages";
import { ContentPageView } from "@/components/content-page";
import { contentMetadata } from "@/lib/content-metadata";

export const metadata: Metadata = contentMetadata(pages.find((page) => page.slug === "education")!);

export default function Page() {
  return <ContentPageView slug="education" />;
}
