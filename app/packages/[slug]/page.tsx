import type { Metadata } from "next";
import { notFound } from "next/navigation";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { slugsOf } from "@/components/ui/links";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { PackageDetail } from "@/components/sections/PackageDetail";
import { Packages } from "@/components/sections/Packages";

// One common detail page for every tour: every card links to the same page, the only slug.
export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.packageDetailBreadcrumb?.seo };

/** The slugs of the cards' links in templates.json; any other slug is a 404 */
const slugs = slugsOf((rawData as TrevantoTemplateData).categories.TravelTourism.sections.Packages?.variants?.TravelPackages1?.items);

export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export default async function PackageDetailsPage({ params }: PageProps<"/packages/[slug]">) {
  const { slug } = await params;
  if (!slugs.includes(slug)) notFound();

  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.packageDetailBreadcrumb} globalUI={commonData.globalUI} />
      <PackageDetail data={sectionData.PackageDetail?.variants?.TravelPackageDetail1} />
      <Packages data={sectionData.Packages?.variants?.TravelPackages3} items={sectionData.Packages?.variants?.TravelPackages1?.items} tone="tint" />
    </main>
  );
}
