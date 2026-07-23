import type { MetadataRoute } from "next";
import { SITE } from "@/lib/constants";

const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? SITE.url;

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["", "/work/artpraxis", "/experience", "/about", "/contact"];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: route === "" || route === "/work/artpraxis" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route === "/work/artpraxis" ? 0.9 : 0.7,
  }));
}
