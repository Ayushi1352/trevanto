import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { TripTypeDetail } from "@/components/sections/TripTypeDetail";
import { Grades } from "@/components/sections/Grades";
import { Packages } from "@/components/sections/Packages";
import { Cta } from "@/components/sections/Cta";

// One common detail page for every trip type: every card links to the same page, the only slug.
export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.tripTypeDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as TrevantoTemplateData).categories.TravelTourism.sections.TripTypes?.variants?.TravelTripTypes1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function TripTypeDetailsPage({ params }: PageProps<"/trip-types/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.tripTypeDetailBreadcrumb} globalUI={commonData.globalUI} />
      <TripTypeDetail data={sectionData.TripTypeDetail?.variants?.TravelTripTypeDetail1} />
      <Grades data={sectionData.Grades?.variants?.TravelGrades1} tone="tint" />
      <Packages data={sectionData.Packages?.variants?.TravelPackages4} items={sectionData.Packages?.variants?.TravelPackages1?.items} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
