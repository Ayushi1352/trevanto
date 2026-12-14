import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { GiftCards } from "@/components/sections/GiftCards";
import { GiftTerms } from "@/components/sections/GiftTerms";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.giftBreadcrumb?.seo };

export default function GiftCardsPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.giftBreadcrumb} globalUI={commonData.globalUI} />
      <GiftCards data={sectionData.GiftCards?.variants?.TravelGiftCards1} company={commonData.company} />
      <GiftTerms data={sectionData.GiftTerms?.variants?.TravelGiftTerms1} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
