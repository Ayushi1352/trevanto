import type { Metadata } from "next";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { AboutUs } from "@/components/sections/AboutUs";
import { Values } from "@/components/sections/Values";
import { Timeline } from "@/components/sections/Timeline";
import { Team } from "@/components/sections/Team";
import { Cta } from "@/components/sections/Cta";

export const metadata: Metadata = { ...(rawData as TrevantoTemplateData).common.aboutBreadcrumb?.seo };

export default function AboutUsPage() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  const commonData = templateData?.common;
  if (!sectionData || !commonData) return null;

  return (
    <main className="flex-1">
      <Breadcrumb data={commonData.aboutBreadcrumb} globalUI={commonData.globalUI} />
      <AboutUs data={sectionData.AboutUs?.variants?.TravelAboutUs1} showButton={false} />
      <Values data={sectionData.Values?.variants?.TravelValues1} tone="tint" />
      <Timeline data={sectionData.Timeline?.variants?.TravelTimeline1} />
      <Team data={sectionData.Team?.variants?.TravelTeam1} limit={4} tone="tint" />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} />
    </main>
  );
}
