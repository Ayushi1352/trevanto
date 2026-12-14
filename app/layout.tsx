import type { CSSProperties } from "react";
import type { Metadata } from "next";
import { Figtree, Schibsted_Grotesk } from "next/font/google";
import rawData from "@/data/templates.json";
import type { TrevantoTemplateData } from "@/types/templates.types";
import { Header } from "@/components/common/Header";
import { Footer } from "@/components/common/Footer";
import { ScrollReveal } from "@/components/ui/ScrollReveal";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import "./globals.css";

// Schibsted Grotesk sets the titles in its medium weight; Figtree sets every other text.
const schibsted = Schibsted_Grotesk({ subsets: ["latin"], weight: ["500"], fallback: ["Arial", "sans-serif"], variable: "--font-schibsted" });
const figtree = Figtree({ subsets: ["latin"], weight: ["400", "500", "600"], fallback: ["Arial", "sans-serif"], variable: "--font-figtree" });

const templateData: TrevantoTemplateData = rawData;
const commonData = templateData.common;

const fontVariables = {
  "--font-primary": commonData.theme.fonts.primary,
  "--font-display": commonData.theme.fonts.display,
} as CSSProperties;

export const metadata: Metadata = {
  title: {
    default: commonData.metadata.title,
    template: `%s | ${commonData.metadata.siteName}`,
  },
  description: commonData.metadata.description,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang={commonData.metadata.lang}
      style={fontVariables}
      data-scroll-behavior="smooth"
      // Root font size: 16px, and from 1024px up it follows a 1440px canvas (1rem = 1/90 of the screen, at most 20px),
      // so 1024px, 1440px and 1800px screens show exactly the same layout, only scaled.
      // Every size on the page is in rem, so it all scales together.
      className={`${schibsted.variable} ${figtree.variable} h-full text-[16px] lg:text-[length:min(20px,calc(100vw/90))] scroll-smooth antialiased [&_:where(a[href],button:not(:disabled),select,summary,label[for],[role=button])]:cursor-pointer motion-reduce:scroll-auto motion-reduce:[&_*]:!duration-[0.01ms]`}
    >
      <body className="min-h-full bg-[var(--color-bg-main)] font-sans text-[var(--color-text)] selection:bg-[var(--color-brand)] selection:text-[var(--color-white)] [&_:focus-visible]:outline [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-2 [&_:focus-visible]:outline-[var(--color-brand)]">
        {/*
          The whole site sits in one frame as wide as the screen, so every background fills it even when the browser is
          zoomed out; the content inside stays at most 90rem wide and centred (the container class).
          --section-gap is the space above and below every section: 56px on every screen, phones to wide desktops.
        */}
        <div className="relative flex min-h-screen w-full flex-col overflow-x-clip [--section-gap:56px]">
          <Header data={templateData.categories.TravelTourism.sections.Header?.variants?.TravelHeader1} company={commonData.company} />
          <ScrollToTop>
            {children}
            <ScrollReveal />
          </ScrollToTop>
          <Footer data={commonData.Footer} company={commonData.company} />
        </div>
      </body>
    </html>
  );
}
