import { AppsSection } from "@/components/sections/apps";
import { HeroSection, VideoShowcase } from "@/components/sections/hero";
import {
  AiDemoSection,
  AudienceSection,
  PackagesSection,
  ProblemFixSection,
  ProcessSection,
  ProofStrip,
  ResultsSection,
  WorkSection
} from "@/components/sections/home";
import { FounderSection } from "@/components/sections/founder-section";
import { FAQSection } from "@/components/sections/faq-section";
import { CTABannerSection } from "@/components/sections/cta-banner";

// Organization / WebSite / founder structured data lives in the root layout.
// Order follows the questions a business owner asks: Is this for me? Can they fix my
// problem? What does it cost? Have they done it before? How does it work? Who are they?
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <VideoShowcase />
      <ProofStrip />
      <AudienceSection />
      <ProblemFixSection />
      <AiDemoSection />
      <PackagesSection />
      <WorkSection />
      <AppsSection />
      <ResultsSection />
      <ProcessSection />
      <FounderSection />
      <FAQSection />
      <CTABannerSection />
    </>
  );
}
