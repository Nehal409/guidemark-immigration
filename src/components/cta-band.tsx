import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";

interface CTABandProps {
  heading?: string;
  subheading?: string;
}

export function CTABand({
  heading = "Ready to Start Your Immigration Journey?",
  subheading = "Book a consultation or submit your free assessment to get started.",
}: CTABandProps) {
  return (
    <section className="relative bg-navy overflow-hidden">
      {/* Subtle diagonal pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="cta-pattern"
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
          <rect width="100%" height="100%" fill="url(#cta-pattern)" />
        </svg>
      </div>

      <div className="container-site relative py-16 md:py-20 text-center">
        <h2 className="font-heading text-3xl md:text-4xl text-white mb-4 text-balance">
          {heading}
        </h2>
        <p className="text-text-on-dark/70 text-lg mb-8 max-w-xl mx-auto">
          {subheading}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/consultation"
            className={cn(
              buttonVariants(),
              "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 px-8 py-6 text-base shadow-lg"
            )}
          >
            Book Consultation
          </Link>
          <Link
            href="/assessment"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "rounded-lg border-white/30 text-white hover:bg-white/10 hover:text-white font-medium px-8 py-6 text-base"
            )}
          >
            Free Assessment →
          </Link>
        </div>
      </div>
    </section>
  );
}
