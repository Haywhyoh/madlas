import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { articleJsonLd, breadcrumbJsonLd, faqJsonLd, jsonLdScriptProps, webPageJsonLd } from "@/lib/json-ld";
import { faqs } from "@/lib/data";
import { getWorkshopMachines } from "@/lib/cms/machines";
import { getPosts } from "@/lib/cms/posts";
import { getFeaturedTeam } from "@/lib/cms/team";
import { getProjects } from "@/lib/cms/projects";
import { fabricationArticle, FabricationGuide } from "@/components/sections/fabrication-guide";
import { Hero } from "@/components/sections/hero";
import { siteConfig } from "@/lib/site-config";
import { TrustTicker } from "@/components/sections/trust-ticker";
import { IntroAbout } from "@/components/sections/intro-about";
import { StatsBar } from "@/components/sections/stats-bar";
import { ServicesGrid } from "@/components/sections/services-grid";
import { WorkshopMachines } from "@/components/sections/workshop-machines";
import { WhyChooseUs } from "@/components/sections/why-choose-us";
import { Industries } from "@/components/sections/industries";
import { Process } from "@/components/sections/process";
import { Team } from "@/components/sections/team";
import { Testimonials } from "@/components/sections/testimonials";
import { ProjectsShowcase } from "@/components/sections/projects-showcase";
import { LocationsStrip } from "@/components/sections/locations-strip";
import { BlogPreview } from "@/components/sections/blog-preview";
import { FaqSection } from "@/components/sections/faq-section";
import { CtaBanner } from "@/components/sections/cta-banner";

export const dynamic = "force-dynamic";

export const metadata: Metadata = buildMetadata({
  title: siteConfig.title,
  description: siteConfig.description,
  path: "/",
  absolute: true,
  keywords: [
    "steel fabrication",
    "metal fabrication",
    "steel construction",
    "metal construction",
    "steel fabrication Lagos",
    "metal fabrication Lagos",
  ],
});

export default async function HomePage() {
  const [featuredTeam, projects, machines, posts] = await Promise.all([
    getFeaturedTeam(),
    getProjects(),
    getWorkshopMachines(),
    getPosts(),
  ]);

  return (
    <>
      <script {...jsonLdScriptProps(faqJsonLd(faqs))} />
      <script
        {...jsonLdScriptProps(
          breadcrumbJsonLd([{ name: "Home", path: "/" }])
        )}
      />
      <script
        {...jsonLdScriptProps(
          webPageJsonLd({
            title: siteConfig.title,
            description: siteConfig.description,
            path: "/",
            dateModified: siteConfig.contentUpdated,
          })
        )}
      />
      <script
        {...jsonLdScriptProps(
          articleJsonLd({
            title: fabricationArticle.title,
            description: fabricationArticle.description,
            path: "/",
            image: siteConfig.ogImage,
            datePublished: siteConfig.contentUpdated,
            dateModified: siteConfig.contentUpdated,
            author: fabricationArticle.author,
            authorUrl: fabricationArticle.authorPath,
          })
        )}
      />
      <Hero />
      <TrustTicker />
      <IntroAbout />
      <StatsBar />
      <ServicesGrid />
      <WorkshopMachines machines={machines} />
      <WhyChooseUs />
      <Industries />
      <Process />
      <Team members={featuredTeam} showViewAll />
      <Testimonials />
      <ProjectsShowcase projects={projects} />
      <LocationsStrip />
      <BlogPreview posts={posts} />
      <FaqSection />
      <CtaBanner />
      <FabricationGuide />
    </>
  );
}
