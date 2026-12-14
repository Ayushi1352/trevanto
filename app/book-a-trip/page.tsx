import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Booking } from "@/components/sections/Booking";
import { Included } from "@/components/sections/Included";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.bookBreadcrumb?.seo };

export default function BookATripPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.bookBreadcrumb} globalUI={commonData.globalUI} />
      <Booking data={sectionData.Booking?.variants?.TravelBooking1} trips={sectionData.Packages?.variants?.TravelPackages1?.items} />
      <Included data={sectionData.Included?.variants?.TravelIncluded1} tone="tint" />
    </main>
  );
}
