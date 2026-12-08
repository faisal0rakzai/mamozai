import type { MetadataRoute } from "next";
import { pages } from "@/content/pages";

export const dynamic = "force-static";

const origin = "https://mamozai.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [{ path: "", priority: 1 }, { path: "/map/", priority: 0.8 }, ...pages.map((page) => ({ path: `/${page.slug}/`, priority: page.slug === "join" ? 0.8 : 0.7 }))];
  return routes.map((route) => ({ url: `${origin}${route.path}`, changeFrequency: "monthly", priority: route.priority }));
}
