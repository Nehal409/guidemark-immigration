import type { Metadata } from "next";
import {
  BarChart3,
  Target,
  Scale,
  FileCheck,
  User,
} from "lucide-react";
import { CTABand } from "@/components/cta-band";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the consultant behind Guidemark Immigration. Evidence-based strategy, analytical rigour, and genuine advocacy for every client.",
  openGraph: {
    title: "About Guidemark Immigration",
    description:
      "Meet the consultant behind Guidemark Immigration. Evidence-based strategy, analytical rigour, and genuine advocacy for every client.",
  },
};

const education = [
  {
    year: "2024",
    degree: "Graduate Diploma, Immigration & Citizenship Law",
    university: "Queen's University",
  },
  {
    year: "2022",
    degree: "Master of Public Health, Epidemiology",
    university: "Purdue University",
  },
  {
    year: "2020",
    degree: "Honours BSc, Psychology & Statistics",
    university: "York University",
  },
  {
    year: "2019",
    degree: "Honours BSc, Biomedical Science",
    university: "York University",
  },
];

const pillars = [
  {
    icon: BarChart3,
    title: "Evidence-Based",
    description:
      "Data-driven strategy using legal precedent and statistical analysis to build the strongest possible case.",
  },
  {
    icon: Target,
    title: "Strategic",
    description:
      "Every application planned with precision and foresight, anticipating officer concerns before they arise.",
  },
  {
    icon: Scale,
    title: "Honest",
    description:
      "Transparent risk assessment so you make informed decisions about your immigration pathway.",
  },
  {
    icon: FileCheck,
    title: "Thorough Documentation",
    description:
      "Meticulous preparation that stands up to scrutiny and leaves nothing to chance.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* ── Hero Banner ── */}
      <section className="relative bg-navy overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="about-grid"
                x="0"
                y="0"
                width="60"
                height="60"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 60 0 L 0 0 0 60"
                  fill="none"
                  stroke="white"
                  strokeWidth="0.5"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#about-grid)" />
          </svg>
        </div>

        <div className="container-site relative py-20 md:py-28 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-white mb-4 text-balance">
            About Guidemark
          </h1>
          <p className="text-text-on-dark/70 text-lg max-w-2xl mx-auto">
            Combining analytical rigour with immigration law expertise to
            deliver outcomes our clients can count on.
          </p>
        </div>
      </section>

      {/* ── Bio Section ── */}
      <section className="section-padding">
        <div className="container-site">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Photo placeholder */}
            <div className="flex justify-center lg:justify-start">
              <div className="relative w-full max-w-md aspect-[3/4] rounded-xl bg-gradient-to-br from-navy/90 to-teal/60 flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-navy/40 to-transparent" />
                <User className="relative h-24 w-24 text-white/30" />
              </div>
            </div>

            {/* Narrative bio */}
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-navy mb-6">
                A Different Kind of Consultant
              </h2>
              <div className="space-y-4 text-text-secondary leading-relaxed text-lg">
                <p>
                  Most immigration consultants come from a legal or
                  administrative background. Guidemark&apos;s founder took a
                  different path — one rooted in epidemiology, biostatistics,
                  and the scientific method. That training instilled a habit of
                  questioning assumptions, weighing evidence, and building
                  arguments that hold up under scrutiny.
                </p>
                <p>
                  After years of studying how data shapes decisions in public
                  health, the transition to immigration law felt natural.
                  Immigration officers evaluate applications against defined
                  criteria, weigh supporting evidence, and make decisions under
                  uncertainty — a framework that mirrors research methodology.
                  Every case at Guidemark is approached the same way: gather the
                  facts, identify the strongest pathway, anticipate weaknesses,
                  and build a submission that leaves nothing to interpretation.
                </p>
                <p>
                  Beyond strategy, what drives this practice is a genuine belief
                  that every applicant deserves an advocate who cares about the
                  outcome as much as they do. Immigration is not paperwork — it
                  is livelihoods, families, and futures. That responsibility is
                  never taken lightly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Education Timeline ── */}
      <section className="section-padding bg-bg-muted">
        <div className="container-site">
          <h2 className="font-heading text-3xl md:text-4xl text-navy text-center mb-16">
            Education &amp; Training
          </h2>

          <div className="relative max-w-2xl mx-auto">
            {/* Vertical connecting line */}
            <div className="absolute left-4 md:left-5 top-2 bottom-2 w-px bg-navy/20" />

            <div className="space-y-12">
              {education.map((entry, i) => (
                <div
                  key={entry.degree}
                  className="relative pl-12 md:pl-14"
                  style={{
                    animationDelay: `${i * 150}ms`,
                  }}
                >
                  {/* Gold dot */}
                  <div className="absolute left-2 md:left-3 top-1.5 w-4 h-4 rounded-full bg-gold border-4 border-bg-muted z-10" />

                  <span className="inline-block text-sm font-semibold text-gold uppercase tracking-wider mb-1">
                    {entry.year}
                  </span>
                  <h3 className="font-sans font-bold text-text-primary text-lg leading-snug mb-1">
                    {entry.degree}
                  </h3>
                  <p className="font-heading text-text-secondary text-base">
                    {entry.university}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Approach Section ── */}
      <section className="section-padding bg-bg-warm">
        <div className="container-site">
          <div className="text-center mb-12">
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
              Our Approach
            </h2>
            <p className="text-text-secondary text-lg max-w-2xl mx-auto">
              Four pillars guide every case we take on.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-white rounded-xl p-6 shadow-sm border border-border-muted"
              >
                <pillar.icon className="h-8 w-8 text-gold mb-4" />
                <h3 className="font-heading text-xl text-navy mb-2">
                  {pillar.title}
                </h3>
                <p className="text-text-secondary leading-relaxed">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Mission Statement ── */}
      <section className="section-padding">
        <div className="container-site max-w-3xl text-center">
          <div className="w-16 h-px bg-gold mx-auto mb-8" />
          <blockquote className="font-heading text-2xl md:text-3xl text-navy leading-snug text-balance">
            &ldquo;Every client deserves honest guidance, strategic preparation,
            and an advocate who treats their case as if it were their
            own.&rdquo;
          </blockquote>
          <div className="w-16 h-px bg-gold mx-auto mt-8" />
        </div>
      </section>

      {/* ── CTA ── */}
      <CTABand />
    </>
  );
}
