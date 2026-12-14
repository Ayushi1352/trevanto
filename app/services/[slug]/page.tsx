import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { ServiceOverview } from "@/components/sections/ServiceOverview";
import { ServiceFigures } from "@/components/sections/ServiceFigures";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

// One common detail page for every service: every card links to the same page, the only slug.
export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.serviceDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as TrevantoTemplateData).categories.TravelTourism.sections.Services?.variants?.TravelServices1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function ServiceDetailsPage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.serviceDetailBreadcrumb} globalUI={commonData.globalUI} />
      <ServiceOverview data={sectionData.ServiceOverview?.variants?.TravelServiceOverview1} />
      <ServiceFigures data={sectionData.ServiceFigures?.variants?.TravelServiceFigures1} />
      <Process data={sectionData.Process?.variants?.TravelProcess1} tone="tint" />
      <Services data={sectionData.Services?.variants?.TravelServices2} items={sectionData.Services?.variants?.TravelServices1?.items} />
    </main>
  );
}
