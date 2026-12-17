import type { MetadataRoute } from "next";
import { content, siteUrl } from "@/lib/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const { contact, privacy, terms, refunds } = content.pages;
  const lastModified = new Date();

  return [
    { url: `${siteUrl}/`, lastModified, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}${contact.path}`, lastModified, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}${privacy.path}`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}${terms.path}`, lastModified, changeFrequency: "yearly", priority: 0.3 },
    { url: `${siteUrl}${refunds.path}`, lastModified, changeFrequency: "yearly", priority: 0.3 },
  ];
}
