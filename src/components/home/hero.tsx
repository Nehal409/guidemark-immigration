import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { ArrowRight, Award, GraduationCap, BarChart3 } from "lucide-react";

const miniStats = [
  { icon: Award, label: "RCIC Licensed" },
  { icon: GraduationCap, label: "Queen's University" },
  { icon: BarChart3, label: "Evidence-Based Approach" },
];

export function Hero() {
  return (
    <section className="relative bg-navy min-h-[90vh] flex items-center overflow-hidden">
      {/* Background geometric pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="hero-grid"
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
          <rect width="100%" height="100%" fill="url(#hero-grid)" />
        </svg>
      </div>

      {/* Gold gradient accent */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gold/5 to-transparent" />

      <div className="container-site relative z-10 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left content */}
          <div className="max-w-xl">
            <h1 className="font-heading text-4xl sm:text-5xl md:text-[56px] leading-[1.1] tracking-tight text-white mb-6">
              Navigate Your Canadian Immigration Journey{" "}
              <span className="text-gold">with Confidence</span>
            </h1>
            <p className="text-lg md:text-xl text-text-on-dark/70 leading-relaxed mb-8 max-w-lg">
              Expert guidance from a Regulated Canadian Immigration Consultant
              backed by evidence-based strategy.
            </p>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                href="/consultation"
                className={cn(
                  buttonVariants(),
                  "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 px-8 h-14 text-base shadow-lg hover:shadow-xl hover:scale-[1.02]"
                )}
              >
                Book Consultation
              </Link>
              <Link
                href="/assessment"
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-lg border-white/30 text-white hover:bg-white/10 hover:text-white font-medium px-8 h-14 text-base group"
                )}
              >
                Free Assessment
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>

            {/* Mini stats */}
            <div className="flex flex-wrap items-center gap-6">
              <p className="text-xs uppercase tracking-wider text-text-on-dark/40 w-full sm:w-auto">
                Trusted by families across Canada
              </p>
              <div className="flex flex-wrap items-center gap-4 sm:gap-6">
                {miniStats.map((stat, i) => (
                  <div
                    key={stat.label}
                    className="flex items-center gap-2 text-text-on-dark/60"
                  >
                    {i > 0 && (
                      <span className="hidden sm:block w-px h-4 bg-white/20 mr-2" />
                    )}
                    <stat.icon className="h-4 w-4 text-gold" />
                    <span className="text-sm font-medium">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right side: abstract graphic placeholder */}
          <div className="hidden lg:flex items-center justify-center">
            <div className="relative w-[420px] h-[420px]">
              <div className="absolute inset-0 rounded-full border border-gold/20" />
              <div className="absolute inset-8 rounded-full border border-gold/15" />
              <div className="absolute inset-16 rounded-full border border-gold/10" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full bg-gradient-to-br from-gold/20 to-teal/10 flex items-center justify-center">
                  <div className="w-32 h-32 rounded-full bg-navy-light/50 border border-gold/30 flex items-center justify-center">
                    <svg
                      viewBox="0 0 64 64"
                      className="w-16 h-16 text-gold"
                      fill="currentColor"
                    >
                      <path d="M32 4l4 12h8l-2 6 6 4-4 2 2 8-6-2-4 6v8l-4-4-4 4v-8l-4-6-6 2 2-8-4-2 6-4-2-6h8z" />
                    </svg>
                  </div>
                </div>
              </div>
              <div className="absolute top-12 right-12 w-3 h-3 rounded-full bg-gold/40 animate-pulse" />
              <div className="absolute bottom-20 left-8 w-2 h-2 rounded-full bg-teal/40 animate-pulse" />
              <div className="absolute top-1/3 right-4 w-2 h-2 rounded-full bg-gold/30 animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
