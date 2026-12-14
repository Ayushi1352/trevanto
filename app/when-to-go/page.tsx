import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { SeasonChart } from "@/components/sections/SeasonChart";
import { BestTime } from "@/components/sections/BestTime";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.whenToGoBreadcrumb?.seo };

export default function WhenToGoPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.whenToGoBreadcrumb} globalUI={commonData.globalUI} />
      <SeasonChart data={sectionData.SeasonChart?.variants?.TravelSeasonChart1} destinations={sectionData.Destinations?.variants?.TravelDestinations1?.items} />
      <BestTime data={sectionData.BestTime?.variants?.TravelBestTime1} destinations={sectionData.Destinations?.variants?.TravelDestinations1?.items} showButton={false} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
