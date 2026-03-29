"use client";

import { useState, useCallback } from "react";
import {
  User,
  Mail,
  Phone,
  Globe,
  Building2,
  Users,
  Heart,
  Award,
  AlertTriangle,
  HelpCircle,
  Clock,
  Zap,
  CalendarClock,
  Compass,
  FilePlus,
  FileX,
  FileCheck,
  Scale,
  MoreHorizontal,
  Shield,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  Lock,
  Timer,
  MessageSquare,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

// ---------------------------------------------------------------------------
// Data
// ---------------------------------------------------------------------------

const COUNTRIES = [
  "India",
  "China",
  "Philippines",
  "Nigeria",
  "Pakistan",
  "Brazil",
  "Mexico",
  "United Kingdom",
  "United States",
  "Other",
] as const;

const SERVICE_CATEGORIES = [
  { id: "temporary", label: "Temporary Residence", icon: Building2 },
  { id: "permanent", label: "Permanent Residence", icon: Award },
  { id: "family", label: "Family Sponsorship", icon: Heart },
  { id: "citizenship", label: "Citizenship", icon: Users },
  { id: "refusal", label: "Refusal / Appeal", icon: AlertTriangle },
  { id: "other", label: "Other", icon: HelpCircle },
] as const;

const TIMELINES = [
  { id: "urgent", label: "Urgent", desc: "Less than 1 month", icon: Zap },
  { id: "soon", label: "Soon", desc: "1 - 3 months", icon: Clock },
  { id: "planning", label: "Planning", desc: "3 - 6 months", icon: CalendarClock },
  { id: "exploring", label: "Exploring", desc: "6+ months", icon: Compass },
] as const;

const HELP_TYPES = [
  { id: "new", label: "New Application", icon: FilePlus },
  { id: "refusal", label: "Refusal Response", icon: FileX },
  { id: "extension", label: "Extension", icon: FileCheck },
  { id: "appeal", label: "Appeal", icon: Scale },
  { id: "other", label: "Other", icon: MoreHorizontal },
] as const;

const STEP_TITLES = [
  "Contact Information",
  "Service Category",
  "Timeline",
  "Type of Help",
  "Additional Details",
  "Review & Submit",
] as const;

const TOTAL_STEPS = STEP_TITLES.length;

// ---------------------------------------------------------------------------
// Trust indicators sidebar data
// ---------------------------------------------------------------------------

const TRUST_ITEMS = [
  { icon: Timer, text: "Takes about 5 minutes" },
  { icon: Shield, text: "No obligation" },
  { icon: MessageSquare, text: "Response within 24 hours" },
  { icon: Lock, text: "Your information is secure" },
] as const;

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export default function AssessmentPage() {
  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState<"forward" | "back">("forward");
  const [submitted, setSubmitted] = useState(false);

  // Form state
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [country, setCountry] = useState("");
  const [serviceCategory, setServiceCategory] = useState("");
  const [timeline, setTimeline] = useState("");
  const [helpType, setHelpType] = useState("");
  const [details, setDetails] = useState("");
  const [refusedBefore, setRefusedBefore] = useState<boolean | null>(null);
  const [criminalRecord, setCriminalRecord] = useState<boolean | null>(null);
  const [consentPrivacy, setConsentPrivacy] = useState(false);
  const [consentContact, setConsentContact] = useState(false);

  const goNext = useCallback(() => {
    if (step < TOTAL_STEPS) {
      setDirection("forward");
      setStep((s) => s + 1);
    }
  }, [step]);

  const goBack = useCallback(() => {
    if (step > 1) {
      setDirection("back");
      setStep((s) => s - 1);
    }
  }, [step]);

  const handleSubmit = useCallback(() => {
    setSubmitted(true);
  }, []);

  const progressPercent = ((step - 1) / (TOTAL_STEPS - 1)) * 100;

  // -------------------------------------------------------------------------
  // Success state
  // -------------------------------------------------------------------------

    if (submitted) {
      return (
      <>
        {/* Hero */}
        <section className="bg-navy pt-24 pb-12 md:pt-28 md:pb-16">
          <div className="container-site text-center">
            <h1 className="font-heading text-3xl text-text-on-dark md:text-4xl">
              Free Immigration Assessment
            </h1>
            <p className="mx-auto mt-3 max-w-xl text-text-on-dark/80">
              Thank you for submitting your assessment.
            </p>
          </div>
        </section>

        <section className="section-padding bg-bg-warm">
          <div className="container-site flex justify-center">
            <div className="w-full max-w-2xl rounded-2xl border border-border-default bg-white p-8 text-center shadow-sm md:p-12">
              <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-success/10">
                <CheckCircle2 className="size-10 text-success" />
              </div>
              <h2 className="font-heading text-2xl text-navy md:text-3xl">
                Thank You!
              </h2>
              <p className="mx-auto mt-4 max-w-md text-text-secondary">
                We&apos;ll review your assessment and respond within{" "}
                <span className="font-semibold text-navy">24 hours</span>. A
                confirmation email has been sent to{" "}
                <span className="font-semibold text-navy">
                  {email || "your email"}
                </span>
                .
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }

  // -------------------------------------------------------------------------
  // Render
  // -------------------------------------------------------------------------

  return (
    <>
      {/* Hero */}
      <section className="bg-navy pt-24 pb-12 md:pt-28 md:pb-16">
        <div className="container-site text-center">
          <h1 className="font-heading text-3xl text-text-on-dark md:text-4xl">
            Free Immigration Assessment
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-text-on-dark/80">
            Tell us about your immigration goals and we&apos;ll provide a
            personalized assessment of your options.
          </p>
        </div>
      </section>

      {/* Form section */}
      <section className="section-padding bg-bg-warm">
        <div className="container-site">
          <div className="mx-auto grid max-w-4xl gap-8 lg:grid-cols-[1fr_260px]">
            {/* Main form card */}
            <div className="rounded-2xl border border-border-default bg-white shadow-sm">
              {/* Progress bar */}
              <div className="px-6 pt-6 md:px-8 md:pt-8">
                <div className="mb-6">
                  <div className="mb-3 flex items-center justify-between text-sm">
                    <span className="font-medium text-text-secondary">
                      Step {step} of {TOTAL_STEPS}
                    </span>
                    <span className="font-medium text-navy">
                      {Math.round(progressPercent)}% complete
                    </span>
                  </div>
                  <div className="h-2 w-full overflow-hidden rounded-full bg-navy/10">
                    <div
                      className="h-full rounded-full bg-gold transition-all duration-500 ease-out"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>
                </div>

                {/* Step indicators */}
                <div className="mb-8 flex items-center justify-between">
                  {STEP_TITLES.map((_, i) => {
                    const stepNum = i + 1;
                    const isCompleted = stepNum < step;
                    const isCurrent = stepNum === step;
                    return (
                      <div key={i} className="flex items-center">
                        <div
                          className={cn(
                            "flex size-8 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300",
                            isCompleted &&
                              "border-gold bg-gold text-navy",
                            isCurrent &&
                              "border-navy bg-navy text-white",
                            !isCompleted &&
                              !isCurrent &&
                              "border-border-default bg-white text-text-secondary"
                          )}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="size-4" />
                          ) : (
                            stepNum
                          )}
                        </div>
                        {stepNum < TOTAL_STEPS && (
                          <div
                            className={cn(
                              "hidden h-0.5 w-4 sm:block md:w-8 lg:w-6 transition-colors duration-300",
                              isCompleted ? "bg-gold" : "bg-border-default"
                            )}
                          />
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Step content */}
              <div className="overflow-hidden px-6 pb-6 md:px-8 md:pb-8">
                <div
                  key={step}
                  className={cn(
                    "animate-fade-in-up",
                    direction === "back" && "direction-[normal]"
                  )}
                >
                  <h2 className="font-heading mb-6 text-xl text-navy md:text-2xl">
                    {STEP_TITLES[step - 1]}
                  </h2>

                  {step === 1 && (
                    <StepContact
                      firstName={firstName}
                      lastName={lastName}
                      email={email}
                      phone={phone}
                      country={country}
                      setFirstName={setFirstName}
                      setLastName={setLastName}
                      setEmail={setEmail}
                      setPhone={setPhone}
                      setCountry={setCountry}
                    />
                  )}
                  {step === 2 && (
                    <StepServiceCategory
                      selected={serviceCategory}
                      setSelected={setServiceCategory}
                    />
                  )}
                  {step === 3 && (
                    <StepTimeline
                      selected={timeline}
                      setSelected={setTimeline}
                    />
                  )}
                  {step === 4 && (
                    <StepHelpType
                      selected={helpType}
                      setSelected={setHelpType}
                    />
                  )}
                  {step === 5 && (
                    <StepDetails
                      details={details}
                      setDetails={setDetails}
                      refusedBefore={refusedBefore}
                      setRefusedBefore={setRefusedBefore}
                      criminalRecord={criminalRecord}
                      setCriminalRecord={setCriminalRecord}
                    />
                  )}
                  {step === 6 && (
                    <StepConsent
                      consentPrivacy={consentPrivacy}
                      setConsentPrivacy={setConsentPrivacy}
                      consentContact={consentContact}
                      setConsentContact={setConsentContact}
                    />
                  )}
                </div>

                {/* Navigation buttons */}
                <div className="mt-8 flex items-center justify-between border-t border-border-default pt-6">
                  {step > 1 ? (
                    <Button
                      variant="outline"
                      size="lg"
                      onClick={goBack}
                      className="gap-2 px-4"
                    >
                      <ChevronLeft className="size-4" />
                      Back
                    </Button>
                  ) : (
                    <div />
                  )}

                  {step < TOTAL_STEPS ? (
                    <Button
                      size="lg"
                      onClick={goNext}
                      className="gap-2 bg-navy px-6 text-white hover:bg-navy-light"
                    >
                      Continue
                      <ChevronRight className="size-4" />
                    </Button>
                  ) : (
                    <Button
                      size="lg"
                      onClick={handleSubmit}
                      disabled={!consentPrivacy}
                      className="gap-2 bg-gold px-8 text-navy hover:bg-gold/90 disabled:opacity-50"
                    >
                      Submit Assessment
                      <ChevronRight className="size-4" />
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Trust sidebar */}
            <aside className="flex flex-col gap-4 lg:pt-8">
              {TRUST_ITEMS.map((item) => (
                <div
                  key={item.text}
                  className="flex items-center gap-3 rounded-xl border border-border-default bg-white p-4 shadow-sm"
                >
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-teal/10">
                    <item.icon className="size-5 text-teal" />
                  </div>
                  <span className="text-sm font-medium text-text-primary">
                    {item.text}
                  </span>
                </div>
              ))}
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}

// ---------------------------------------------------------------------------
// Step 1: Contact Information
// ---------------------------------------------------------------------------

function StepContact({
  firstName,
  lastName,
  email,
  phone,
  country,
  setFirstName,
  setLastName,
  setEmail,
  setPhone,
  setCountry,
}: {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  country: string;
  setFirstName: (v: string) => void;
  setLastName: (v: string) => void;
  setEmail: (v: string) => void;
  setPhone: (v: string) => void;
  setCountry: (v: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="firstName">
            <User className="size-4 text-text-secondary" />
            First Name
          </Label>
          <Input
            id="firstName"
            placeholder="John"
            value={firstName}
            onChange={(e) => setFirstName(e.target.value)}
            className="h-10"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name</Label>
          <Input
            id="lastName"
            placeholder="Doe"
            value={lastName}
            onChange={(e) => setLastName(e.target.value)}
            className="h-10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">
          <Mail className="size-4 text-text-secondary" />
          Email Address
        </Label>
        <Input
          id="email"
          type="email"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-10"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">
          <Phone className="size-4 text-text-secondary" />
          Phone Number
        </Label>
        <Input
          id="phone"
          type="tel"
          placeholder="+1 (555) 000-0000"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          className="h-10"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="country">
          <Globe className="size-4 text-text-secondary" />
          Country of Citizenship
        </Label>
        <select
          id="country"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          className={cn(
            "h-10 w-full rounded-lg border border-input bg-transparent px-2.5 text-sm transition-colors outline-none",
            "focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50",
            !country && "text-muted-foreground"
          )}
        >
          <option value="" disabled>
            Select your country
          </option>
          {COUNTRIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 2: Service Category
// ---------------------------------------------------------------------------

function StepServiceCategory({
  selected,
  setSelected,
}: {
  selected: string;
  setSelected: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {SERVICE_CATEGORIES.map((cat) => {
        const isActive = selected === cat.id;
        return (
          <button
            key={cat.id}
            type="button"
            onClick={() => setSelected(cat.id)}
            className={cn(
              "flex flex-col items-center gap-3 rounded-xl border-2 p-5 text-center transition-all duration-200",
              "hover:border-gold/50 hover:shadow-sm",
              isActive
                ? "border-gold bg-gold/5 shadow-sm"
                : "border-border-default bg-white"
            )}
          >
            <div
              className={cn(
                "flex size-12 items-center justify-center rounded-full transition-colors",
                isActive ? "bg-gold/20 text-gold" : "bg-bg-muted text-text-secondary"
              )}
            >
              <cat.icon className="size-6" />
            </div>
            <span
              className={cn(
                "text-sm font-semibold",
                isActive ? "text-navy" : "text-text-primary"
              )}
            >
              {cat.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 3: Timeline
// ---------------------------------------------------------------------------

function StepTimeline({
  selected,
  setSelected,
}: {
  selected: string;
  setSelected: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {TIMELINES.map((tl) => {
        const isActive = selected === tl.id;
        return (
          <button
            key={tl.id}
            type="button"
            onClick={() => setSelected(tl.id)}
            className={cn(
              "flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200",
              "hover:border-gold/50 hover:shadow-sm",
              isActive
                ? "border-gold bg-gold/5 shadow-sm"
                : "border-border-default bg-white"
            )}
          >
            <div
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                isActive ? "bg-gold/20 text-gold" : "bg-bg-muted text-text-secondary"
              )}
            >
              <tl.icon className="size-5" />
            </div>
            <div>
              <p
                className={cn(
                  "font-semibold",
                  isActive ? "text-navy" : "text-text-primary"
                )}
              >
                {tl.label}
              </p>
              <p className="text-sm text-text-secondary">{tl.desc}</p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 4: Help Type
// ---------------------------------------------------------------------------

function StepHelpType({
  selected,
  setSelected,
}: {
  selected: string;
  setSelected: (v: string) => void;
}) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {HELP_TYPES.map((ht) => {
        const isActive = selected === ht.id;
        return (
          <button
            key={ht.id}
            type="button"
            onClick={() => setSelected(ht.id)}
            className={cn(
              "flex items-center gap-4 rounded-xl border-2 p-4 text-left transition-all duration-200",
              "hover:border-gold/50 hover:shadow-sm",
              isActive
                ? "border-gold bg-gold/5 shadow-sm"
                : "border-border-default bg-white"
            )}
          >
            <div
              className={cn(
                "flex size-11 shrink-0 items-center justify-center rounded-full transition-colors",
                isActive ? "bg-gold/20 text-gold" : "bg-bg-muted text-text-secondary"
              )}
            >
              <ht.icon className="size-5" />
            </div>
            <span
              className={cn(
                "font-semibold",
                isActive ? "text-navy" : "text-text-primary"
              )}
            >
              {ht.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 5: Additional Details
// ---------------------------------------------------------------------------

function YesNoToggle({
  label,
  value,
  onChange,
}: {
  label: string;
  value: boolean | null;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="rounded-xl border border-border-default p-4">
      <p className="mb-3 text-sm font-medium text-text-primary">{label}</p>
      <div className="flex gap-3">
        {[
          { val: true, text: "Yes" },
          { val: false, text: "No" },
        ].map((opt) => (
          <button
            key={opt.text}
            type="button"
            onClick={() => onChange(opt.val)}
            className={cn(
              "flex-1 rounded-lg border-2 py-2 text-sm font-semibold transition-all duration-200",
              value === opt.val
                ? "border-gold bg-gold/10 text-navy"
                : "border-border-default bg-white text-text-secondary hover:border-gold/30"
            )}
          >
            {opt.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function StepDetails({
  details,
  setDetails,
  refusedBefore,
  setRefusedBefore,
  criminalRecord,
  setCriminalRecord,
}: {
  details: string;
  setDetails: (v: string) => void;
  refusedBefore: boolean | null;
  setRefusedBefore: (v: boolean) => void;
  criminalRecord: boolean | null;
  setCriminalRecord: (v: boolean) => void;
}) {
  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="details">Describe your situation</Label>
        <Textarea
          id="details"
          placeholder="Tell us about your immigration goals, current status, and any relevant details..."
          value={details}
          onChange={(e) => setDetails(e.target.value)}
          className="min-h-32"
        />
      </div>

      <YesNoToggle
        label="Have you been refused a visa or immigration application before?"
        value={refusedBefore}
        onChange={setRefusedBefore}
      />
      <YesNoToggle
        label="Do you have a criminal record?"
        value={criminalRecord}
        onChange={setCriminalRecord}
      />
    </div>
  );
}

// ---------------------------------------------------------------------------
// Step 6: Consent & Submit
// ---------------------------------------------------------------------------

function StepConsent({
  consentPrivacy,
  setConsentPrivacy,
  consentContact,
  setConsentContact,
}: {
  consentPrivacy: boolean;
  setConsentPrivacy: (v: boolean) => void;
  consentContact: boolean;
  setConsentContact: (v: boolean) => void;
}) {
  return (
    <div className="space-y-6">
      <p className="text-sm text-text-secondary">
        Please review and confirm the following before submitting your
        assessment.
      </p>

      <div className="space-y-4">
        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-default p-4 transition-colors hover:bg-bg-muted/50">
          <Checkbox
            checked={consentPrivacy}
            onCheckedChange={(checked) => setConsentPrivacy(checked)}
            className="mt-0.5"
          />
          <div>
            <p className="text-sm font-medium text-text-primary">
              Privacy Policy Consent{" "}
              <span className="text-error">*</span>
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              I agree that my personal information will be collected and
              processed in accordance with Guidemark Immigration&apos;s privacy
              policy. I understand my data will be used solely for the purpose of
              assessing my immigration needs.
            </p>
          </div>
        </label>

        <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-border-default p-4 transition-colors hover:bg-bg-muted/50">
          <Checkbox
            checked={consentContact}
            onCheckedChange={(checked) => setConsentContact(checked)}
            className="mt-0.5"
          />
          <div>
            <p className="text-sm font-medium text-text-primary">
              Contact Consent
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              I consent to being contacted by Guidemark Immigration via email or
              phone regarding my assessment and related immigration services.
            </p>
          </div>
        </label>
      </div>

      {!consentPrivacy && (
        <p className="text-xs text-text-secondary">
          You must agree to the privacy policy to submit the assessment.
        </p>
      )}
    </div>
  );
}
