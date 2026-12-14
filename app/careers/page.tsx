import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Included } from "@/components/sections/Included";
import { OpenRoles } from "@/components/sections/OpenRoles";
import { Values } from "@/components/sections/Values";
import { Process } from "@/components/sections/Process";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.careersBreadcrumb?.seo };

export default function CareersPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.careersBreadcrumb} globalUI={commonData.globalUI} />
      <Included data={sectionData.Included?.variants?.TravelIncluded2} />
      <OpenRoles data={sectionData.OpenRoles?.variants?.TravelOpenRoles1} tone="tint" />
      <Values data={sectionData.Values?.variants?.TravelValues2} />
      <Process data={sectionData.Process?.variants?.TravelProcess3} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta2} />
    </main>
  );
}
