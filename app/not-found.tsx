import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { NotFound } from "@/components/sections/NotFound";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).categories.TravelTourism.sections.NotFound?.variants?.TravelNotFound1?.seo };

export default function NotFoundPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex flex-1 items-center">
      <NotFound data={sectionData.NotFound?.variants?.TravelNotFound1} />
    </main>
  );
}
