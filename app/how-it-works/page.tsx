import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Process } from "@/components/sections/Process";
import { Included } from "@/components/sections/Included";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.howItWorksBreadcrumb?.seo };

export default function HowItWorksPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.howItWorksBreadcrumb} globalUI={commonData.globalUI} />
      <Process data={sectionData.Process?.variants?.TravelProcess1} />
      <Included data={sectionData.Included?.variants?.TravelIncluded1} tone="tint" />
      <Faq data={sectionData.Faq?.variants?.TravelFaq1} groups={sectionData.Faq?.variants?.TravelFaq1?.groups} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
