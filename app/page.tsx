import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutUs } from "@/components/sections/AboutUs";
import { DestinationIndex } from "@/components/sections/DestinationIndex";
import { Packages } from "@/components/sections/Packages";
import { Services } from "@/components/sections/Services";
import { Gallery } from "@/components/sections/Gallery";
import { Testimonials } from "@/components/sections/Testimonials";
import { Blogs } from "@/components/sections/Blogs";
import { Faq } from "@/components/sections/Faq";
import { Cta } from "@/components/sections/Cta";

export default function Home() {
  const templateData: TrevantoTemplateData = rawData;
  const sectionData = templateData?.categories?.TravelTourism?.sections;
  if (!sectionData) return null;

  return (
    <main className="flex-1">
      <HeroSection data={sectionData.Hero?.variants?.TravelHero1} />
      <AboutUs data={sectionData.AboutUs?.variants?.TravelAboutUs1} tone="tint" />
      <DestinationIndex data={sectionData.Destinations?.variants?.TravelDestinations1} />
      <Packages data={sectionData.Packages?.variants?.TravelPackages1} items={sectionData.Packages?.variants?.TravelPackages1?.items} tone="tint" />
      <Services data={sectionData.Services?.variants?.TravelServices3} items={sectionData.Services?.variants?.TravelServices1?.items} />
      <Gallery data={sectionData.Gallery?.variants?.TravelGallery2} items={sectionData.Gallery?.variants?.TravelGallery1?.items} limit={6} hideTabs tone="tint" />
      <Testimonials data={sectionData.Testimonials?.variants?.TravelTestimonials1} />
      <Blogs data={sectionData.Blogs?.variants?.TravelBlogs1} items={sectionData.Blogs?.variants?.TravelBlogs1?.items} tone="tint" />
      <Faq data={sectionData.Faq?.variants?.TravelFaq1} groups={sectionData.Faq?.variants?.TravelFaq1?.groups} />
      <Cta data={sectionData.Cta?.variants?.TravelCta1} tone="tint" />
    </main>
  );
}
