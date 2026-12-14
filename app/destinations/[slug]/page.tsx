import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { DestinationDetail } from "@/components/sections/DestinationDetail";
import { DestinationHighlights } from "@/components/sections/DestinationHighlights";
import { DestinationTips } from "@/components/sections/DestinationTips";
import { Destinations } from "@/components/sections/Destinations";

// One common detail page for every country: every card links to the same page, the only slug.
export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.destinationDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as TrevantoTemplateData).categories.TravelTourism.sections.Destinations?.variants?.TravelDestinations1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function DestinationDetailsPage({ params }: PageProps<"/destinations/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.destinationDetailBreadcrumb} globalUI={commonData.globalUI} />
      <DestinationDetail data={sectionData.DestinationDetail?.variants?.TravelDestinationDetail1} />
      <DestinationHighlights data={sectionData.DestinationHighlights?.variants?.TravelDestinationHighlights1} tone="tint" />
      <DestinationTips data={sectionData.DestinationTips?.variants?.TravelDestinationTips1} />
      <Destinations data={sectionData.Destinations?.variants?.TravelDestinations3} items={sectionData.Destinations?.variants?.TravelDestinations1?.items} tone="tint" />
    </main>
  );
}
