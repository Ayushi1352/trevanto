import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Destinations } from "@/components/sections/Destinations";
import { BestTime } from "@/components/sections/BestTime";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.destinationsBreadcrumb?.seo };

export default function DestinationsPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.destinationsBreadcrumb} globalUI={commonData.globalUI} />
      <Destinations data={sectionData.Destinations?.variants?.TravelDestinations2} items={sectionData.Destinations?.variants?.TravelDestinations1?.items} />
      <BestTime data={sectionData.BestTime?.variants?.TravelBestTime1} destinations={sectionData.Destinations?.variants?.TravelDestinations1?.items} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
