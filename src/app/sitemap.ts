import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", "/services"].map((path) => ({
    url: "https://www.istvanbiczyk.com" + path,
  }));
}
