import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Reviews } from "@/components/sections/Reviews";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.reviewsBreadcrumb?.seo };

export default function ReviewsPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.reviewsBreadcrumb} globalUI={commonData.globalUI} />
      <Reviews data={sectionData.Reviews?.variants?.TravelReviews1} items={sectionData.Testimonials?.variants?.TravelTestimonials1?.items} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
