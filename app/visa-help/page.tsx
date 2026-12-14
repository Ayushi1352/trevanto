import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { VisaHelp } from "@/components/sections/VisaHelp";
import { Process } from "@/components/sections/Process";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.visaBreadcrumb?.seo };

export default function VisaHelpPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.visaBreadcrumb} globalUI={commonData.globalUI} />
      <VisaHelp data={sectionData.VisaHelp?.variants?.TravelVisaHelp1} />
      <Process data={sectionData.Process?.variants?.TravelProcess2} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
