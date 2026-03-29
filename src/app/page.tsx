import { Hero } from "@/components/home/hero";
import { TrustBar } from "@/components/home/trust-bar";
import { ServicesOverview } from "@/components/home/services-overview";
import { WhyGuidemark } from "@/components/home/why-guidemark";
import { StatsCounter } from "@/components/home/stats-counter";
import { Testimonials } from "@/components/home/testimonials";
import { AssessmentCTA } from "@/components/home/assessment-cta";
import { BlogPreview } from "@/components/home/blog-preview";
import { CTABand } from "@/components/cta-band";

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesOverview />
      <WhyGuidemark />
      <StatsCounter />
      <Testimonials />
      <AssessmentCTA />
      <BlogPreview />
      <CTABand />
    </>
  );
}
