import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Sitemap } from "@/components/sections/Sitemap";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.sitemapBreadcrumb?.seo };

export default function SitemapPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.sitemapBreadcrumb} globalUI={commonData.globalUI} />
      <Sitemap data={sectionData.Sitemap?.variants?.TravelSitemap1} />
    </main>
  );
}
