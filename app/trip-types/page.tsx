import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TripTypes } from "@/components/sections/TripTypes";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.tripTypesBreadcrumb?.seo };

export default function TripTypesPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.tripTypesBreadcrumb} globalUI={commonData.globalUI} />
      <TripTypes data={sectionData.TripTypes?.variants?.TravelTripTypes2} items={sectionData.TripTypes?.variants?.TravelTripTypes1?.items} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
