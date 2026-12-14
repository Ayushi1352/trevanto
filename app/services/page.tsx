import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Services } from "@/components/sections/Services";
import { Process } from "@/components/sections/Process";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.servicesBreadcrumb?.seo };

export default function ServicesPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.servicesBreadcrumb} globalUI={commonData.globalUI} />
      <Services data={sectionData.Services?.variants?.TravelServices1} items={sectionData.Services?.variants?.TravelServices1?.items} />
      <Process data={sectionData.Process?.variants?.TravelProcess1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
