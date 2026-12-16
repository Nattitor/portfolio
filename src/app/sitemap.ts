import type { MetadataRoute } from "next";
import { portfolioData } from "@/constants/portfolioData";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: portfolioData.profile.url,
      lastModified: new Date("2026-12-15T00:00:00Z"),
      alternates: {
        languages: {
          es: portfolioData.profile.url,
          en: `${portfolioData.profile.url}/?lang=en`,
        },
      },
    },
  ];
}
