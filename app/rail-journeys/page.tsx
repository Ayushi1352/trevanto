import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { RailJourneys } from "@/components/sections/RailJourneys";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.railBreadcrumb?.seo };

export default function RailJourneysPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.railBreadcrumb} globalUI={commonData.globalUI} />
      <RailJourneys data={sectionData.RailJourneys?.variants?.TravelRailJourneys1} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
