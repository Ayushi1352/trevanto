import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PlanTrip } from "@/components/sections/PlanTrip";
import { Included } from "@/components/sections/Included";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.planBreadcrumb?.seo };

export default function PlanYourTripPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.planBreadcrumb} globalUI={commonData.globalUI} />
      <PlanTrip data={sectionData.PlanTrip?.variants?.TravelPlanTrip1} destinations={sectionData.Destinations?.variants?.TravelDestinations1?.items} tripTypes={sectionData.TripTypes?.variants?.TravelTripTypes1?.items} />
      <Included data={sectionData.Included?.variants?.TravelIncluded1} tone="tint" />
    </main>
  );
}
