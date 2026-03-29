import Link from "next/link";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { Clock, ShieldCheck, MessageSquare, FileCheck } from "lucide-react";

const benefits = [
  { icon: Clock, text: "Takes 5 minutes" },
  { icon: ShieldCheck, text: "No obligation" },
  { icon: MessageSquare, text: "Personalized response" },
  { icon: FileCheck, text: "Response within 24 hours" },
];

export function AssessmentCTA() {
  return (
    <section className="section-padding bg-bg-warm">
      <div className="container-site">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left: Form preview graphic */}
          <div className="hidden lg:block">
            <div className="relative max-w-md mx-auto">
              <div className="bg-white rounded-xl border border-border-muted p-8 shadow-sm">
                {/* Progress bar preview */}
                <div className="flex items-center gap-2 mb-6">
                  {[1, 2, 3, 4, 5, 6].map((step) => (
                    <div key={step} className="flex items-center gap-2 flex-1">
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-medium ${
                          step <= 2
                            ? "bg-gold text-navy"
                            : "bg-bg-muted text-text-secondary"
                        }`}
                      >
                        {step}
                      </div>
                      {step < 6 && (
                        <div
                          className={`flex-1 h-0.5 ${
                            step < 2 ? "bg-gold" : "bg-bg-muted"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>

                {/* Fake form fields */}
                <div className="space-y-4">
                  <div className="h-4 bg-bg-muted rounded w-3/4" />
                  <div className="h-10 bg-bg-muted rounded-lg" />
                  <div className="h-10 bg-bg-muted rounded-lg" />
                  <div className="grid grid-cols-2 gap-3">
                    <div className="h-20 bg-bg-muted rounded-lg" />
                    <div className="h-20 bg-gold/10 rounded-lg border-2 border-gold" />
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -right-4 w-24 h-24 rounded-xl bg-gold/10 -z-10" />
              <div className="absolute -top-4 -left-4 w-16 h-16 rounded-xl bg-teal/5 -z-10" />
            </div>
          </div>

          {/* Right: Content */}
          <div>
            <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
              Not Sure Where to Start?
            </h2>
            <p className="text-text-secondary text-lg leading-relaxed mb-8 max-w-lg">
              Complete our free assessment and we&apos;ll identify the best
              immigration pathway for your situation.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit.text} className="flex items-center gap-3">
                  <div className="flex items-center justify-center w-8 h-8 rounded-full bg-gold/10">
                    <benefit.icon className="h-4 w-4 text-gold" />
                  </div>
                  <span className="text-text-primary font-medium">
                    {benefit.text}
                  </span>
                </div>
              ))}
            </div>

            <Link
              href="/assessment"
              className={cn(
                buttonVariants(),
                "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 px-8 h-14 text-base shadow-md hover:shadow-lg hover:scale-[1.02] group"
              )}
            >
              Start Free Assessment
              <span className="ml-2 group-hover:translate-x-1 transition-transform inline-block">
                →
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
