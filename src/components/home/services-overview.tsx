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

const services = [
  {
    icon: Plane,
    title: "Temporary Residence",
    description:
      "Work permits, study permits, visitor visas, and extensions for your stay in Canada.",
    href: "/services/temporary-residence",
  },
  {
    icon: Home,
    title: "Permanent Residence",
    description:
      "Express Entry, Provincial Nominee Programs, and other pathways to call Canada home.",
    href: "/services/permanent-residence",
  },
  {
    icon: Heart,
    title: "Family Sponsorship",
    description:
      "Reunite with your loved ones through spouse, parent, and dependent sponsorship.",
    href: "/services/family-sponsorship",
  },
  {
    icon: Flag,
    title: "Citizenship",
    description:
      "Complete your Canadian journey with citizenship applications and test preparation.",
    href: "/services/citizenship",
  },
  {
    icon: ShieldX,
    title: "Refusals & Appeals",
    description:
      "Strategic responses to application refusals, judicial reviews, and appeals.",
    href: "/services/refusals-appeals",
  },
  {
    icon: AlertTriangle,
    title: "Inadmissibility",
    description:
      "Navigate criminal, medical, and misrepresentation inadmissibility challenges.",
    href: "/services/inadmissibility",
  },
];

export function ServicesOverview() {
  return (
    <section className="section-padding bg-white">
      <div className="container-site">
        {/* Section header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            Our Immigration Services
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Comprehensive support across every immigration pathway to Canada
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {services.map((service) => (
            <Link
              key={service.href}
              href={service.href}
              className="group relative bg-white border border-border-muted rounded-xl p-8 hover:shadow-lg transition-all duration-300 hover:-translate-y-0.5"
            >
              {/* Gold top border on hover */}
              <div className="absolute top-0 left-0 right-0 h-0.5 bg-gold scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-t-xl" />

              <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-gold/10 text-gold mb-5 group-hover:bg-gold/20 transition-colors">
                <service.icon className="h-6 w-6" />
              </div>

              <h3 className="font-heading text-xl md:text-2xl text-navy mb-3">
                {service.title}
              </h3>

              <p className="text-text-secondary text-[15px] leading-relaxed mb-4">
                {service.description}
              </p>

              <span className="inline-flex items-center text-teal text-sm font-medium group-hover:text-teal-light transition-colors">
                Learn more
                <ArrowRight className="ml-1.5 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </span>
            </Link>
          ))}
        </div>

        {/* View all link */}
        <div className="text-center mt-10">
          <Link
            href="/services"
            className="inline-flex items-center text-navy font-medium hover:text-teal transition-colors group"
          >
            View All Services
            <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  );
}
