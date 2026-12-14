import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Cruises } from "@/components/sections/Cruises";
import { CabinGuide } from "@/components/sections/CabinGuide";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.cruisesBreadcrumb?.seo };

export default function CruisesPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.cruisesBreadcrumb} globalUI={commonData.globalUI} />
      <Cruises data={sectionData.Cruises?.variants?.TravelCruises1} />
      <CabinGuide data={sectionData.CabinGuide?.variants?.TravelCabinGuide1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
