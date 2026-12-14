import type { Metadata } from "next";
import { Suspense } from "react";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Packages, PackagesSearch } from "@/components/sections/Packages";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.packagesBreadcrumb?.seo };

export default function PackagesPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.packagesBreadcrumb} globalUI={commonData.globalUI} />
      {/* the address can hold a search from the home page; until it is read, every tour is shown */}
      <Suspense fallback={<Packages data={sectionData.Packages?.variants?.TravelPackages2} items={sectionData.Packages?.variants?.TravelPackages1?.items} pagination={commonData.globalUI.pagination} tone="tint" />}>
        <PackagesSearch data={sectionData.Packages?.variants?.TravelPackages2} items={sectionData.Packages?.variants?.TravelPackages1?.items} pagination={commonData.globalUI.pagination} tone="tint" />
      </Suspense>
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
