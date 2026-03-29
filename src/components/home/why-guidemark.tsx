import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

const differentiators = [
  {
    title: "Evidence-Based Strategy",
    description:
      "Every application built on data, legal precedent, and proven methodologies.",
  },
  {
    title: "Honest Risk Assessment",
    description:
      "Know your real chances before you invest. No false promises, just transparent guidance.",
  },
  {
    title: "Strategic Documentation",
    description:
      "Meticulous preparation that immigration officers trust — every detail matters.",
  },
  {
    title: "Regulated & Accountable",
    description:
      "Licensed RCIC-IRB professional — your investment is protected by regulatory oversight.",
  },
];

export function WhyGuidemark() {
  return (
    <section className="section-padding bg-bg-warm">
      <div className="container-site">
        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16 items-center">
          {/* Left content — 3 cols */}
          <div className="lg:col-span-3">
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-10">
              Why Choose Guidemark?
            </h2>

            <div className="space-y-8">
              {differentiators.map((item) => (
                <div key={item.title} className="flex gap-4">
                  <div className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gold/15 mt-0.5">
                    <Check className="h-4 w-4 text-gold" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-navy text-lg mb-1">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-10">
              <Link
                href="/consultation"
                className={cn(
                  buttonVariants(),
                  "rounded-lg bg-navy text-white font-medium hover:bg-navy-light transition-all duration-200 px-6 h-12 text-base group"
                )}
              >
                Book a Consultation
                <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">
                  →
                </span>
              </Link>
            </div>
          </div>

          {/* Right graphic — 2 cols */}
          <div className="lg:col-span-2 hidden lg:flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-navy/5 to-gold/10 border border-border-muted" />
              <div className="absolute inset-4 rounded-xl bg-white/80 border border-border-muted flex items-center justify-center">
                <div className="text-center p-8">
                  <div className="w-20 h-20 mx-auto rounded-full bg-gold/10 flex items-center justify-center mb-4">
                    <svg
                      viewBox="0 0 48 48"
                      className="w-10 h-10 text-gold"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M24 4v40M4 24h40M12 12l24 24M36 12L12 36" />
                      <circle cx="24" cy="24" r="8" />
                    </svg>
                  </div>
                  <p className="font-heading text-navy text-lg">
                    Your Pathway
                  </p>
                  <p className="text-sm text-text-secondary mt-1">
                    Strategically planned
                  </p>
                </div>
              </div>
              <div className="absolute -top-3 -right-3 w-6 h-6 rounded-full bg-gold/20" />
              <div className="absolute -bottom-2 -left-2 w-4 h-4 rounded-full bg-teal/20" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
