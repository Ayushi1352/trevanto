import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { LegalContent } from "@/components/sections/LegalContent";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.privacyBreadcrumb?.seo };

export default function PrivacyPolicyPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.privacyBreadcrumb} globalUI={commonData.globalUI} />
      <LegalContent data={sectionData.LegalContent?.variants?.TravelLegal1} />
    </main>
  );
}
