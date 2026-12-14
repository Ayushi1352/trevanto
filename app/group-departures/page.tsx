import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { GroupDepartures } from "@/components/sections/GroupDepartures";
import { Included } from "@/components/sections/Included";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.departuresBreadcrumb?.seo };

export default function GroupDeparturesPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.departuresBreadcrumb} globalUI={commonData.globalUI} />
      <GroupDepartures data={sectionData.GroupDepartures?.variants?.TravelGroupDepartures1} packages={sectionData.Packages?.variants?.TravelPackages1?.items} />
      <Included data={sectionData.Included?.variants?.TravelIncluded1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
