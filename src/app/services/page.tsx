import Link from "next/link";
import {
  Plane,
  Home,
  Heart,
  Flag,
  ShieldX,
  AlertTriangle,
  ArrowRight,
} from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { CTABand } from "@/components/cta-band";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Immigration Services | Guidemark Immigration",
  description:
    "Explore Guidemark Immigration's comprehensive services including work permits, permanent residence, family sponsorship, citizenship, refusals & appeals, and inadmissibility solutions.",
  openGraph: {
    title: "Our Immigration Services | Guidemark Immigration",
    description:
      "Comprehensive Canadian immigration services — from temporary visas to citizenship. Expert guidance every step of the way.",
    type: "website",
  },
};

const serviceCategories = [
  {
    icon: Plane,
    title: "Temporary Residence",
    slug: "temporary-residence",
    bullets: [
      "Work Permits (LMIA & Open)",
      "Study Permits & Extensions",
      "Visitor Visas & Super Visa",
      "Status Extensions & Restoration",
    ],
  },
  {
    icon: Home,
    title: "Permanent Residence",
    slug: "permanent-residence",
    bullets: [
      "Express Entry (FSW, CEC, FST)",
      "Provincial Nominee Programs",
      "Atlantic Immigration Program",
      "Start-up Visa Program",
    ],
  },
  {
    icon: Heart,
    title: "Family Sponsorship",
    slug: "family-sponsorship",
    bullets: [
      "Spousal & Partner Sponsorship",
      "Parent & Grandparent Sponsorship",
      "Dependent Children",
      "Super Visa Applications",
    ],
  },
  {
    icon: Flag,
    title: "Citizenship",
    slug: "citizenship",
    bullets: [
      "Citizenship Applications",
      "Citizenship Test Preparation",
      "Resumption of Citizenship",
      "Proof of Citizenship",
    ],
  },
  {
    icon: ShieldX,
    title: "Refusals & Appeals",
    slug: "refusals-appeals",
    bullets: [
      "Application Refusal Response",
      "Judicial Review Applications",
      "Immigration Appeals (IAD)",
      "Reconsideration Requests",
    ],
  },
  {
    icon: AlertTriangle,
    title: "Inadmissibility",
    slug: "inadmissibility",
    bullets: [
      "Criminal Inadmissibility",
      "Medical Inadmissibility",
      "Misrepresentation Issues",
      "Temporary Resident Permits (TRP)",
    ],
  },
];

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="hero-grid"
                x="0"
                y="0"
                width="40"
                height="40"
                patternUnits="userSpaceOnUse"
                patternTransform="rotate(45)"
              >
                <line
                  x1="0"
                  y1="0"
                  x2="0"
                  y2="40"
                  stroke="white"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#hero-grid)" />
          </svg>
        </div>

        <div className="container-site relative py-20 md:py-28 text-center">
          <h1 className="font-heading text-4xl md:text-5xl lg:text-6xl text-white mb-6 text-balance">
            Our Immigration Services
          </h1>
          <p className="text-text-on-dark/70 text-lg md:text-xl max-w-2xl mx-auto text-balance">
            From your first visa application to Canadian citizenship, Guidemark
            provides expert guidance through every stage of your immigration
            journey.
          </p>
        </div>
      </section>

      {/* Service Category Grid */}
      <section className="section-padding bg-bg-warm">
        <div className="container-site">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {serviceCategories.map((service) => (
              <div
                key={service.slug}
                className="group relative bg-white border border-border-muted rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-t-2 hover:border-t-gold"
              >
                {/* Gold top border on hover */}
                <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-xl" />

                <div className="flex items-center justify-center w-14 h-14 rounded-lg bg-gold/10 text-gold mb-6 group-hover:bg-gold/20 transition-colors">
                  <service.icon className="h-7 w-7" />
                </div>

                <h2 className="font-heading text-xl md:text-2xl text-navy mb-4">
                  {service.title}
                </h2>

                <ul className="space-y-2 mb-6">
                  {service.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2 text-text-secondary text-[15px]"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                      {bullet}
                    </li>
                  ))}
                </ul>

                <Link
                  href={`/services/${service.slug}`}
                  className="inline-flex items-center text-teal font-medium text-sm group-hover:text-teal-light transition-colors"
                >
                  Explore
                  <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Not Sure CTA */}
      <section className="section-padding bg-white">
        <div className="container-site text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            Not Sure Which Service You Need?
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-8">
            Take our free assessment and we will recommend the best immigration
            pathway based on your profile and goals.
          </p>
          <Link
            href="/assessment"
            className={cn(
              buttonVariants(),
              "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 px-8 py-6 text-base shadow-lg"
            )}
          >
            Start Free Assessment
          </Link>
        </div>
      </section>

      {/* CTABand */}
      <CTABand />
    </>
  );
}
