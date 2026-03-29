"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, ChevronDown, Phone } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetTitle,
} from "@/components/ui/sheet";

const services = [
  {
    title: "Temporary Residence",
    href: "/services/temporary-residence",
    description: "Work permits, study permits, visitor visas & extensions",
  },
  {
    title: "Permanent Residence",
    href: "/services/permanent-residence",
    description: "Express Entry, PNP, CEC & other PR pathways",
  },
  {
    title: "Family Sponsorship",
    href: "/services/family-sponsorship",
    description: "Spouse, parent, grandparent & dependent sponsorship",
  },
  {
    title: "Citizenship",
    href: "/services/citizenship",
    description: "Citizenship applications, tests & ceremony preparation",
  },
  {
    title: "Refusals & Appeals",
    href: "/services/refusals-appeals",
    description: "Application refusal responses, judicial reviews & appeals",
  },
  {
    title: "Inadmissibility",
    href: "/services/inadmissibility",
    description: "Criminal, medical & misrepresentation inadmissibility",
  },
];

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", hasDropdown: true },
  { label: "Resources", href: "/resources" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm shadow-md"
          : "bg-transparent"
      }`}
    >
      {/* Top bar with phone */}
      <div
        className={`hidden md:block transition-all duration-300 ${
          scrolled ? "h-0 overflow-hidden opacity-0" : "h-auto opacity-100"
        }`}
      >
        <div className="container-site flex justify-end py-2">
          <a
            href="tel:+1234567890"
            className="flex items-center gap-1.5 text-sm text-text-on-dark/80 hover:text-gold transition-colors"
          >
            <Phone className="h-3.5 w-3.5" />
            +1 (xxx) xxx-xxxx
          </a>
        </div>
      </div>

      <nav className="container-site">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link href="/" className="flex flex-col">
            <span
              className={`font-heading text-2xl md:text-[28px] leading-tight tracking-tight transition-colors duration-300 ${
                scrolled ? "text-navy" : "text-white"
              }`}
            >
              GUIDEMARK
            </span>
            <span
              className={`text-[10px] md:text-xs uppercase tracking-[0.12em] transition-colors duration-300 ${
                scrolled ? "text-text-secondary" : "text-text-on-dark/70"
              }`}
            >
              Immigration Consulting
            </span>
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) =>
              link.hasDropdown ? (
                <div
                  key={link.label}
                  className="relative"
                  onMouseEnter={() => setServicesOpen(true)}
                  onMouseLeave={() => setServicesOpen(false)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 px-4 py-2 text-[15px] font-medium rounded-lg transition-colors duration-200 ${
                      scrolled
                        ? "text-text-primary hover:text-navy hover:bg-bg-muted"
                        : "text-text-on-dark/90 hover:text-white hover:bg-white/10"
                    }`}
                  >
                    {link.label}
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${
                        servicesOpen ? "rotate-180" : ""
                      }`}
                    />
                  </Link>

                  {/* Mega menu */}
                  <div
                    className={`absolute top-full left-1/2 -translate-x-1/2 pt-2 transition-all duration-200 ${
                      servicesOpen
                        ? "opacity-100 visible translate-y-0"
                        : "opacity-0 invisible -translate-y-2"
                    }`}
                  >
                    <div className="w-[600px] bg-white rounded-xl shadow-xl border border-border-default p-6">
                      <div className="grid grid-cols-2 gap-3">
                        {services.map((service) => (
                          <Link
                            key={service.href}
                            href={service.href}
                            className="group flex flex-col gap-1 rounded-lg p-3 hover:bg-bg-warm transition-colors"
                          >
                            <span className="text-sm font-semibold text-navy group-hover:text-teal transition-colors">
                              {service.title}
                            </span>
                            <span className="text-xs text-text-secondary leading-relaxed">
                              {service.description}
                            </span>
                          </Link>
                        ))}
                      </div>
                      <div className="mt-4 pt-4 border-t border-border-default">
                        <Link
                          href="/services"
                          className="text-sm font-medium text-teal hover:text-teal-light transition-colors"
                        >
                          View all services →
                        </Link>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-4 py-2 text-[15px] font-medium rounded-lg transition-colors duration-200 ${
                    scrolled
                      ? "text-text-primary hover:text-navy hover:bg-bg-muted"
                      : "text-text-on-dark/90 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/assessment"
              className={cn(
                buttonVariants({ variant: "outline" }),
                `rounded-lg font-medium transition-all duration-200 ${
                  scrolled
                    ? "border-navy text-navy hover:bg-navy hover:text-white"
                    : "border-white/40 text-white hover:bg-white/10 hover:text-white"
                }`
              )}
            >
              Free Assessment
            </Link>
            <Link
              href="/consultation"
              className={cn(
                buttonVariants(),
                "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 shadow-sm"
              )}
            >
              Book Consultation
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className={`lg:hidden p-2 rounded-lg transition-colors ${
                scrolled
                  ? "text-navy hover:bg-bg-muted"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Open menu"
            >
              <Menu className="h-6 w-6" />
            </SheetTrigger>
            <SheetContent
              side="right"
              className="w-full sm:w-[400px] bg-white p-0"
            >
              <SheetTitle className="sr-only">Navigation Menu</SheetTitle>
              <div className="flex flex-col h-full">
                {/* Mobile header */}
                <div className="flex items-center justify-between p-6 border-b border-border-default">
                  <Link
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex flex-col"
                  >
                    <span className="font-heading text-2xl text-navy">
                      GUIDEMARK
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-text-secondary">
                      Immigration Consulting
                    </span>
                  </Link>
                </div>

                {/* Mobile nav links */}
                <div className="flex-1 overflow-y-auto py-6 px-6">
                  <div className="flex flex-col gap-1">
                    {navLinks.map((link) => (
                      <div key={link.label}>
                        <Link
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center justify-between py-3 px-3 text-lg font-medium text-text-primary hover:text-navy hover:bg-bg-warm rounded-lg transition-colors"
                        >
                          {link.label}
                          {link.hasDropdown && (
                            <ChevronDown className="h-5 w-5 text-text-secondary" />
                          )}
                        </Link>
                        {link.hasDropdown && (
                          <div className="ml-4 mt-1 mb-2 flex flex-col gap-0.5">
                            {services.map((service) => (
                              <Link
                                key={service.href}
                                href={service.href}
                                onClick={() => setMobileOpen(false)}
                                className="py-2 px-3 text-sm text-text-secondary hover:text-navy hover:bg-bg-warm rounded-lg transition-colors"
                              >
                                {service.title}
                              </Link>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Mobile CTAs */}
                <div className="p-6 border-t border-border-default flex flex-col gap-3">
                  <Link
                    href="/consultation"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      buttonVariants(),
                      "w-full rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light h-12 text-base"
                    )}
                  >
                    Book Consultation
                  </Link>
                  <Link
                    href="/assessment"
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      buttonVariants({ variant: "outline" }),
                      "w-full rounded-lg border-navy text-navy font-medium hover:bg-navy hover:text-white h-12 text-base"
                    )}
                  >
                    Free Assessment
                  </Link>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
}
