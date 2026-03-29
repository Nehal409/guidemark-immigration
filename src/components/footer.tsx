import Link from "next/link";
import { Mail, Phone, ExternalLink, Globe, Camera } from "lucide-react";

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms of Use", href: "/terms" },
];

const serviceLinks = [
  { label: "Temporary Residence", href: "/services/temporary-residence" },
  { label: "Permanent Residence", href: "/services/permanent-residence" },
  { label: "Family Sponsorship", href: "/services/family-sponsorship" },
  { label: "Citizenship", href: "/services/citizenship" },
  { label: "Refusals & Appeals", href: "/services/refusals-appeals" },
  { label: "Inadmissibility", href: "/services/inadmissibility" },
];

const socialLinks = [
  { icon: ExternalLink, href: "#", label: "LinkedIn" },
  { icon: Globe, href: "#", label: "Facebook" },
  { icon: Camera, href: "#", label: "Instagram" },
];

export function Footer() {
  return (
    <footer className="bg-navy relative">
      {/* Gold accent line */}
      <div className="h-0.5 bg-gold" />

      <div className="container-site section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-flex flex-col">
              <span className="font-heading text-2xl text-white">
                GUIDEMARK
              </span>
              <span className="text-[10px] uppercase tracking-[0.12em] text-text-on-dark/60">
                Immigration Consulting
              </span>
            </Link>
            <p className="mt-4 text-sm text-text-on-dark/70 leading-relaxed max-w-xs">
              Expert guidance from a Regulated Canadian Immigration Consultant.
              Navigate your journey with confidence.
            </p>

            {/* RCIC Badge area */}
            <div className="mt-6 p-4 border border-white/10 rounded-xl">
              <p className="text-xs uppercase tracking-wider text-gold font-medium">
                RCIC Licensed
              </p>
              <p className="text-sm text-text-on-dark/70 mt-1">
                RCIC-IRB #R______
              </p>
              <a
                href="#"
                className="text-xs text-gold hover:text-gold-light transition-colors mt-2 inline-block"
              >
                Verify on Public Register →
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-on-dark/70 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-text-on-dark/70 hover:text-white transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gold mb-6">
              Contact
            </h3>
            <ul className="space-y-4">
              <li>
                <a
                  href="mailto:consult@guidemarkimmigration.ca"
                  className="flex items-start gap-3 text-sm text-text-on-dark/70 hover:text-white transition-colors group"
                >
                  <Mail className="h-4 w-4 mt-0.5 text-gold group-hover:text-gold-light flex-shrink-0" />
                  <span>consult@guidemarkimmigration.ca</span>
                </a>
              </li>
              <li>
                <a
                  href="tel:+1234567890"
                  className="flex items-center gap-3 text-sm text-text-on-dark/70 hover:text-white transition-colors group"
                >
                  <Phone className="h-4 w-4 text-gold group-hover:text-gold-light flex-shrink-0" />
                  <span>+1 (xxx) xxx-xxxx</span>
                </a>
              </li>
              <li className="pt-2">
                <p className="text-sm text-text-on-dark/50 mb-1">
                  Office Hours
                </p>
                <p className="text-sm text-text-on-dark/70">
                  Mon – Fri: 9am – 5pm EST
                </p>
              </li>
            </ul>

            {/* Social */}
            <div className="mt-8 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/5 text-text-on-dark/60 hover:bg-gold hover:text-navy transition-all duration-200"
                >
                  <social.icon className="h-4 w-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-site py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs text-text-on-dark/40 text-center md:text-left max-w-2xl">
              Immigration outcomes are not guaranteed. Past results do not
              guarantee future outcomes. Each case is assessed individually by
              Immigration, Refugees and Citizenship Canada (IRCC). Guidemark
              Immigration Consulting Inc. is a Regulated Canadian Immigration
              Consultant practice.
            </p>
            <p className="text-xs text-text-on-dark/40 whitespace-nowrap">
              © {new Date().getFullYear()} Guidemark Immigration Consulting Inc.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
