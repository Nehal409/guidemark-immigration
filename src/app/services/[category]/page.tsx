import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { buttonVariants } from "@/lib/button-variants";
import { cn } from "@/lib/utils";
import { CTABand } from "@/components/cta-band";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import type { Metadata } from "next";

/* -------------------------------------------------------------------------- */
/*  Data                                                                      */
/* -------------------------------------------------------------------------- */

interface SubService {
  title: string;
  description: string;
  requirements: string[];
}

interface FAQ {
  question: string;
  answer: string;
}

interface ServiceCategory {
  title: string;
  description: string;
  heroDescription: string;
  subServices: SubService[];
  faqs: FAQ[];
}

const serviceData: Record<string, ServiceCategory> = {
  "temporary-residence": {
    title: "Temporary Residence",
    description: "Work permits, study permits, visitor visas, and extensions",
    heroDescription:
      "Whether you are coming to Canada to work, study, or visit, we help you navigate the temporary residence process with confidence and clarity.",
    subServices: [
      {
        title: "Work Permits",
        description:
          "Secure your Canadian work permit through LMIA-based, LMIA-exempt, or Open Work Permit streams. We assess your eligibility and prepare a complete application.",
        requirements: [
          "Valid job offer from a Canadian employer (LMIA-based)",
          "Labour Market Impact Assessment or LMIA exemption",
          "Proof of qualifications and work experience",
          "Medical exam and police clearance (if required)",
        ],
      },
      {
        title: "Study Permits",
        description:
          "From initial study permits to extensions and post-graduation work permits, we support international students at every stage of their academic journey in Canada.",
        requirements: [
          "Acceptance letter from a Designated Learning Institution (DLI)",
          "Proof of financial support for tuition and living expenses",
          "Clean criminal record and medical exam",
          "Intent to leave Canada upon permit expiry",
        ],
      },
      {
        title: "Visitor Visas",
        description:
          "Apply for tourist visas, Super Visas for parents and grandparents, or business visitor visas. We ensure your application demonstrates strong ties and proper documentation.",
        requirements: [
          "Valid passport and travel documents",
          "Proof of financial means for the visit",
          "Invitation letter (if applicable)",
          "Ties to home country (employment, property, family)",
        ],
      },
      {
        title: "Status Extensions & Restoration",
        description:
          "Extend your stay in Canada or restore your status if it has lapsed. We help you maintain legal status while continuing your plans in Canada.",
        requirements: [
          "Application submitted before current status expires",
          "Valid reason for extension of stay",
          "Continued compliance with permit conditions",
          "Proof of financial support during extended stay",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does it take to process a work permit?",
        answer:
          "Processing times vary depending on the type of work permit and your country of residence. LMIA-based work permits typically take 4-12 weeks, while LMIA-exempt permits may be processed in 2-8 weeks. We monitor processing times closely and submit applications strategically.",
      },
      {
        question: "Can I bring my family on a study permit?",
        answer:
          "Yes. Your spouse or common-law partner may be eligible for an open work permit, and your dependent children can attend school in Canada. We help prepare complete family applications to keep everyone together.",
      },
      {
        question: "What happens if my temporary status expires?",
        answer:
          "If your status expires, you may be eligible to apply for restoration of status within 90 days of expiry. After that window, you may need to leave Canada and apply from abroad. Contact us immediately if your status has lapsed.",
      },
      {
        question:
          "Do I need an LMIA for every type of work permit?",
        answer:
          "No. Several work permit categories are LMIA-exempt, including intra-company transfers, NAFTA/CUSMA professionals, international agreements, and certain open work permits. We assess which stream best fits your situation.",
      },
    ],
  },
  "permanent-residence": {
    title: "Permanent Residence",
    description:
      "Express Entry, Provincial Nominee Programs, and pathways to call Canada home",
    heroDescription:
      "Make Canada your permanent home. We guide you through the complex permanent residence landscape to find the fastest and most reliable pathway for your profile.",
    subServices: [
      {
        title: "Express Entry",
        description:
          "Navigate the Federal Skilled Worker (FSW), Canadian Experience Class (CEC), and Federal Skilled Trades (FST) programs. We optimize your Comprehensive Ranking System score and manage your profile from start to landing.",
        requirements: [
          "Minimum one year of skilled work experience",
          "Language test results (IELTS or CELPIP / TEF)",
          "Education Credential Assessment (ECA) for foreign credentials",
          "Proof of settlement funds (unless currently working in Canada)",
        ],
      },
      {
        title: "Provincial Nominee Programs (PNP)",
        description:
          "Each province and territory has unique immigration streams tailored to local labour market needs. We identify the best PNP stream for your profile and manage the dual application process.",
        requirements: [
          "Meet specific provincial stream requirements",
          "Connection to the nominating province (job offer, education, or family)",
          "Language proficiency and education credentials",
          "Intent to live and work in the nominating province",
        ],
      },
      {
        title: "Atlantic Immigration Program",
        description:
          "A pathway for skilled workers and international graduates to settle in Atlantic Canada (New Brunswick, Nova Scotia, Prince Edward Island, Newfoundland and Labrador).",
        requirements: [
          "Valid job offer from a designated employer in Atlantic Canada",
          "Minimum one year of work experience (or Atlantic Canadian degree)",
          "Language proficiency at CLB/NCLC 4 or higher",
          "Settlement plan and proof of financial support",
        ],
      },
      {
        title: "Start-up Visa Program",
        description:
          "For entrepreneurs with innovative business ideas. Secure a commitment from a designated Canadian venture capital fund, angel investor group, or business incubator to qualify.",
        requirements: [
          "Letter of support from a designated organization",
          "Language proficiency at CLB 5 or higher",
          "Sufficient settlement funds",
          "Viable and scalable business plan",
        ],
      },
    ],
    faqs: [
      {
        question: "What CRS score do I need for Express Entry?",
        answer:
          "CRS cut-off scores vary with each draw and are influenced by the number of candidates in the pool. Recent rounds have ranged from 430 to 530+. We help you maximize your score through strategies like provincial nominations (+600 points), improving language scores, and obtaining Canadian education or work experience.",
      },
      {
        question: "Can I apply to a PNP without a job offer?",
        answer:
          "Yes, many PNP streams allow you to apply without a job offer, particularly through Express Entry-aligned streams. Some streams prioritize candidates with connections to the province such as previous education or work experience there.",
      },
      {
        question: "How long does the PR process take?",
        answer:
          "Express Entry applications are typically processed within 6 months of receiving an Invitation to Apply (ITA). PNP processing adds 2-6 months for the provincial nomination stage. We ensure your application is complete from day one to avoid unnecessary delays.",
      },
      {
        question:
          "What is the difference between Express Entry and a Provincial Nominee Program?",
        answer:
          "Express Entry is a federal system that manages applications for three federal programs. PNPs are run by individual provinces and may have different requirements. Many PNP streams are aligned with Express Entry, giving you a 600-point CRS boost. We often recommend a combined strategy for the best results.",
      },
    ],
  },
  "family-sponsorship": {
    title: "Family Sponsorship",
    description:
      "Reunite with your loved ones through sponsorship programs",
    heroDescription:
      "Family is at the heart of immigration. We help Canadian citizens and permanent residents sponsor their family members to join them in Canada through the appropriate sponsorship stream.",
    subServices: [
      {
        title: "Spousal & Partner Sponsorship",
        description:
          "Sponsor your spouse, common-law partner, or conjugal partner to become a Canadian permanent resident. We handle both inland and outland applications with care.",
        requirements: [
          "Sponsor must be a Canadian citizen or permanent resident",
          "Genuine relationship with sufficient proof",
          "Financial ability to support the sponsored person",
          "Medical exam and police clearance for the sponsored person",
        ],
      },
      {
        title: "Parent & Grandparent Sponsorship",
        description:
          "Bring your parents and grandparents to Canada permanently. We help you prepare for the annual intake window and ensure your financial obligations are clearly documented.",
        requirements: [
          "Meet minimum necessary income (LICO + 30%) for three consecutive tax years",
          "Undertaking to support for 20 years",
          "Sponsor must be a Canadian citizen or permanent resident, 18 years or older",
          "Parents/grandparents must pass medical and security checks",
        ],
      },
      {
        title: "Dependent Children",
        description:
          "Include your dependent children in your sponsorship application or sponsor them separately. We ensure no family member is left behind.",
        requirements: [
          "Child must be under 22 and unmarried/not in a common-law relationship",
          "Financial capacity to support the child",
          "Proof of parent-child relationship",
          "Medical and security clearances",
        ],
      },
      {
        title: "Super Visa Applications",
        description:
          "A multi-entry visa allowing parents and grandparents to visit Canada for up to 5 years at a time without the need to renew their status.",
        requirements: [
          "Invitation letter from the child or grandchild in Canada",
          "Proof of the host's minimum income (LICO)",
          "Canadian medical insurance for at least one year",
          "Medical exam prior to arrival",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does spousal sponsorship take?",
        answer:
          "Inland spousal sponsorship currently takes approximately 12-18 months. Outland applications may take 12-15 months. Processing times fluctuate, and we keep you updated at every stage.",
      },
      {
        question: "Can I sponsor my parents if I am a permanent resident?",
        answer:
          "Yes, both Canadian citizens and permanent residents can sponsor their parents and grandparents, provided they meet the income requirements for the three most recent tax years.",
      },
      {
        question: "What if my sponsorship application is refused?",
        answer:
          "If your application is refused, you may be able to appeal to the Immigration Appeal Division (IAD). We analyze the refusal reasons and advise on the strongest path forward, whether that is an appeal, reapplication, or alternative approach.",
      },
      {
        question:
          "Is there a difference between a Super Visa and Parent/Grandparent Sponsorship?",
        answer:
          "Yes. A Super Visa is a temporary, multi-entry visitor visa allowing stays of up to 5 years per visit. Sponsorship leads to permanent residence. Many families use the Super Visa as a bridge while waiting for the sponsorship intake to open.",
      },
    ],
  },
  citizenship: {
    title: "Citizenship",
    description:
      "Complete your Canadian journey with citizenship applications and test preparation",
    heroDescription:
      "Becoming a Canadian citizen is the final step in your immigration journey. We ensure you meet all requirements and submit a thorough, accurate application.",
    subServices: [
      {
        title: "Citizenship Applications",
        description:
          "We prepare and submit your Canadian citizenship application, ensuring all residence calculations, documentation, and tax filing obligations are in order.",
        requirements: [
          "Permanent resident status in Canada",
          "Physical presence of at least 1,095 days in the last 5 years",
          "Filed Canadian income taxes for at least 3 years within the 5-year period",
          "Language proficiency in English or French (ages 18-54)",
        ],
      },
      {
        title: "Citizenship Test Preparation",
        description:
          "Prepare for your citizenship test on Canadian history, values, institutions, and symbols with our structured study guidance and practice materials.",
        requirements: [
          "Knowledge of Canada's history, values, and institutions",
          "Understanding of the rights and responsibilities of citizenship",
          "Familiarity with Canadian geography and government structure",
          "Ability to communicate in English or French",
        ],
      },
      {
        title: "Resumption of Citizenship",
        description:
          "If you lost your Canadian citizenship, you may be eligible to resume it. We guide you through the application process and eligibility requirements.",
        requirements: [
          "Previously held Canadian citizenship",
          "Became a permanent resident of Canada",
          "Met physical presence requirements",
          "No prohibitions under the Citizenship Act",
        ],
      },
      {
        title: "Proof of Citizenship",
        description:
          "Obtain a citizenship certificate to prove your Canadian citizenship. Essential for those born abroad to Canadian parents or who need to replace a lost certificate.",
        requirements: [
          "Evidence of Canadian citizenship (birth certificate, naturalization record)",
          "Supporting identity documents",
          "Completed application form with photographs",
          "Applicable government fees",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does the citizenship process take?",
        answer:
          "From application submission to the oath ceremony, the citizenship process typically takes 12-18 months. Processing times can vary. We ensure your application is complete to avoid any delays.",
      },
      {
        question: "Do I need to take a citizenship test?",
        answer:
          "Applicants between 18 and 54 years of age at the time of application must take the citizenship test. The test covers Canadian history, geography, government, rights, and responsibilities. We provide study resources and guidance.",
      },
      {
        question: "Can I hold dual citizenship in Canada?",
        answer:
          "Yes, Canada allows dual or multiple citizenships. You can become a Canadian citizen without giving up your current citizenship, subject to the laws of your other country of nationality.",
      },
      {
        question: "What if I fail the citizenship test?",
        answer:
          "If you do not pass the written test, you will be scheduled for a hearing with a citizenship official. This is an oral assessment covering the same material. We help you prepare for both scenarios.",
      },
    ],
  },
  "refusals-appeals": {
    title: "Refusals & Appeals",
    description:
      "Strategic responses to application refusals, judicial reviews, and appeals",
    heroDescription:
      "A refusal is not the end of the road. Our team analyzes the reasons for refusal and builds a strong case for reconsideration, appeal, or judicial review.",
    subServices: [
      {
        title: "Application Refusal Response",
        description:
          "We analyze your refusal letter in detail, identify weaknesses in the original application, and prepare a comprehensive resubmission that directly addresses the officer's concerns.",
        requirements: [
          "Copy of the refusal letter and GCMS notes",
          "Original application documents",
          "New or additional supporting evidence",
          "Detailed submission letter addressing refusal reasons",
        ],
      },
      {
        title: "Judicial Review",
        description:
          "When an immigration decision is legally flawed, we can apply to the Federal Court of Canada for a judicial review. This is a time-sensitive process requiring immediate action.",
        requirements: [
          "Application filed within 15-60 days of the decision (depending on type)",
          "Grounds that the decision was unreasonable or procedurally unfair",
          "GCMS notes and complete application record",
          "Legal arguments supported by case law",
        ],
      },
      {
        title: "Immigration Appeals (IAD)",
        description:
          "Appeal sponsorship refusals or removal orders to the Immigration Appeal Division. We represent you before the tribunal and present compelling evidence in your favour.",
        requirements: [
          "Notice of appeal filed within 30 days of the decision",
          "Grounds for appeal (legal error, factual error, humanitarian and compassionate)",
          "Supporting documentation and witness testimony",
          "Representation at oral hearings",
        ],
      },
      {
        title: "Reconsideration Requests",
        description:
          "Request that an immigration officer reconsider a negative decision based on new information or evidence that was not previously available.",
        requirements: [
          "New evidence not previously submitted",
          "Clear explanation of how new evidence changes the assessment",
          "Timely submission after the original decision",
          "Complete documentation package",
        ],
      },
    ],
    faqs: [
      {
        question: "How quickly must I act after a refusal?",
        answer:
          "Timelines vary. Judicial review applications must be filed within 15 days (in-Canada decisions) or 60 days (overseas decisions). Appeals to the IAD must be filed within 30 days. Contact us as soon as possible after a refusal to preserve your options.",
      },
      {
        question: "Should I reapply or appeal after a refusal?",
        answer:
          "It depends on the grounds for refusal. If the decision involved a legal error, judicial review may be appropriate. If the refusal was due to insufficient documentation, a stronger reapplication may be the better strategy. We assess your specific situation and advise accordingly.",
      },
      {
        question: "What are GCMS notes and why are they important?",
        answer:
          "GCMS (Global Case Management System) notes are the internal records of the immigration officer who reviewed your application. They reveal the exact reasons for a decision and are essential for building a successful appeal or reapplication strategy.",
      },
      {
        question: "Can I stay in Canada while my appeal is in progress?",
        answer:
          "In many cases, yes. If you have valid temporary status or your appeal stays a removal order, you may remain in Canada during the process. We advise on maintaining your legal status throughout.",
      },
    ],
  },
  inadmissibility: {
    title: "Inadmissibility",
    description:
      "Navigate criminal, medical, and misrepresentation challenges",
    heroDescription:
      "Being found inadmissible to Canada does not mean there are no options. We specialize in overcoming inadmissibility grounds so you can achieve your immigration goals.",
    subServices: [
      {
        title: "Criminal Inadmissibility",
        description:
          "Overcome criminal inadmissibility through Criminal Rehabilitation, Temporary Resident Permits, or Record Suspensions. We evaluate your situation and identify the most effective remedy.",
        requirements: [
          "Disclosure of all criminal convictions and charges",
          "Court records and police certificates",
          "Evidence of rehabilitation and community ties",
          "Minimum waiting period (typically 5 years after sentence completion)",
        ],
      },
      {
        title: "Medical Inadmissibility",
        description:
          "Address medical inadmissibility findings related to health conditions that may pose a danger to public health or cause excessive demand on Canadian health services.",
        requirements: [
          "Immigration Medical Examination (IME) results",
          "Specialist medical reports and treatment plans",
          "Mitigation plan demonstrating reduced demand on health services",
          "Response to procedural fairness letter within the deadline",
        ],
      },
      {
        title: "Misrepresentation",
        description:
          "A finding of misrepresentation can result in a 5-year ban from Canada. We help you respond to allegations, demonstrate honest intent, and apply for relief through humanitarian and compassionate considerations.",
        requirements: [
          "Detailed explanation of the circumstances",
          "Evidence that misrepresentation was not intentional (if applicable)",
          "Supporting documents to correct the record",
          "Humanitarian and compassionate grounds for relief",
        ],
      },
      {
        title: "Temporary Resident Permits (TRP)",
        description:
          "A TRP allows inadmissible individuals to enter or remain in Canada temporarily when there is a justified reason. We prepare compelling TRP applications that demonstrate your need outweighs any risk.",
        requirements: [
          "Compelling reason to enter or remain in Canada",
          "Risk assessment demonstrating low risk to Canadians",
          "Supporting documentation (business, family, medical needs)",
          "Evidence of compliance with any previous immigration conditions",
        ],
      },
    ],
    faqs: [
      {
        question: "How long does Criminal Rehabilitation take?",
        answer:
          "Criminal Rehabilitation applications are processed at Canadian consulates abroad and typically take 6-12 months or longer. You must have completed all sentences at least 5 years prior to applying. Once approved, the inadmissibility is permanently resolved.",
      },
      {
        question:
          "Can I enter Canada with a DUI on my record?",
        answer:
          "A DUI (impaired driving) conviction can make you inadmissible to Canada, as it may correspond to a serious offence under Canadian law. Options include Criminal Rehabilitation, a TRP for urgent travel, or deemed rehabilitation if 10+ years have passed since sentence completion.",
      },
      {
        question:
          "What happens if I am found inadmissible for misrepresentation?",
        answer:
          "A misrepresentation finding results in a 5-year ban from applying for most immigration programs. However, you may seek relief through humanitarian and compassionate grounds or challenge the finding through judicial review if it was made in error. Time is critical, so contact us immediately.",
      },
      {
        question: "Is a Temporary Resident Permit a permanent solution?",
        answer:
          "No, a TRP is a temporary measure that allows you to enter or stay in Canada for a specific period despite being inadmissible. For a permanent solution, you would need to pursue Criminal Rehabilitation, address the medical condition, or resolve the underlying inadmissibility ground.",
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*  Static Params                                                             */
/* -------------------------------------------------------------------------- */

export function generateStaticParams() {
  return Object.keys(serviceData).map((category) => ({ category }));
}

/* -------------------------------------------------------------------------- */
/*  Metadata                                                                  */
/* -------------------------------------------------------------------------- */

type PageProps = { params: Promise<{ category: string }> };

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { category } = await params;
  const service = serviceData[category];
  if (!service) return {};

  return {
    title: `${service.title} Services | Guidemark Immigration`,
    description: service.heroDescription,
    openGraph: {
      title: `${service.title} — Guidemark Immigration`,
      description: service.heroDescription,
      type: "website",
    },
  };
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                      */
/* -------------------------------------------------------------------------- */

export default async function ServiceCategoryPage({ params }: PageProps) {
  const { category } = await params;
  const service = serviceData[category];

  if (!service) notFound();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-bg-warm border-b border-border-muted">
        <nav className="container-site py-3" aria-label="Breadcrumb">
          <ol className="flex items-center gap-1.5 text-sm text-text-secondary">
            <li>
              <Link
                href="/"
                className="hover:text-navy transition-colors"
              >
                Home
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li>
              <Link
                href="/services"
                className="hover:text-navy transition-colors"
              >
                Services
              </Link>
            </li>
            <li>
              <ChevronRight className="h-3.5 w-3.5" />
            </li>
            <li className="text-navy font-medium">{service.title}</li>
          </ol>
        </nav>
      </div>

      {/* Hero */}
      <section className="bg-navy relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.03]">
          <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
            <defs>
              <pattern
                id="cat-hero-grid"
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
            <rect width="100%" height="100%" fill="url(#cat-hero-grid)" />
          </svg>
        </div>

        <div className="container-site relative py-16 md:py-24 text-center">
          <h1 className="font-heading text-4xl md:text-5xl text-white mb-6 text-balance">
            {service.title}
          </h1>
          <p className="text-text-on-dark/70 text-lg md:text-xl max-w-2xl mx-auto text-balance">
            {service.heroDescription}
          </p>
        </div>
      </section>

      {/* Sub-services Grid */}
      <section className="section-padding bg-bg-warm">
        <div className="container-site">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4 text-center">
            How We Can Help
          </h2>
          <p className="text-text-secondary text-lg text-center max-w-2xl mx-auto mb-12">
            Explore our {service.title.toLowerCase()} services and find the
            right pathway for your situation.
          </p>

          <div className="grid md:grid-cols-2 gap-6 md:gap-8">
            {service.subServices.map((sub) => (
              <div
                key={sub.title}
                className="bg-white border border-border-muted rounded-xl p-6 md:p-8 flex flex-col"
              >
                <h3 className="font-heading text-xl md:text-2xl text-navy mb-3">
                  {sub.title}
                </h3>
                <p className="text-text-secondary text-[15px] leading-relaxed mb-5">
                  {sub.description}
                </p>

                <div className="mb-6">
                  <p className="text-sm font-semibold text-navy mb-2.5">
                    Key Requirements
                  </p>
                  <ul className="space-y-2">
                    {sub.requirements.map((req) => (
                      <li
                        key={req}
                        className="flex items-start gap-2 text-text-secondary text-sm"
                      >
                        <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                        {req}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 border-t border-border-muted">
                  <Link
                    href="/assessment"
                    className="inline-flex items-center text-teal font-medium text-sm hover:text-teal-light transition-colors"
                  >
                    Learn More
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                  <Link
                    href="/consultation"
                    className={cn(
                      buttonVariants(),
                      "rounded-lg bg-gold text-navy font-semibold hover:bg-gold-light transition-all duration-200 px-5 py-2 text-sm"
                    )}
                  >
                    Book Consultation
                    <ArrowRight className="ml-1.5 h-4 w-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="section-padding bg-white">
        <div className="container-site max-w-3xl">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4 text-center">
            Frequently Asked Questions
          </h2>
          <p className="text-text-secondary text-lg text-center mb-10">
            Common questions about {service.title.toLowerCase()} services
          </p>

          <Accordion>
            {service.faqs.map((faq, i) => (
              <AccordionItem key={i} className="border-b border-border-muted">
                <AccordionTrigger className="py-5 text-base font-semibold text-navy hover:no-underline cursor-pointer">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-secondary leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Ready to Apply CTA */}
      <section className="section-padding bg-bg-warm">
        <div className="container-site text-center">
          <h2 className="font-heading text-3xl md:text-4xl text-navy mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto mb-8">
            Book a consultation with our team or take our free assessment to see
            which {service.title.toLowerCase()} pathway is right for you.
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
                "rounded-lg border-navy text-navy hover:bg-navy hover:text-white font-medium px-8 py-6 text-base"
              )}
            >
              Free Assessment
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTABand */}
      <CTABand />
    </>
  );
}
