# Guidemark Immigration Consulting — Requirements & Implementation Plan

## Context

Mahrukh Shah is launching **Guidemark Immigration Consulting Inc.** (guidemarkimmigration.ca), a Regulated Canadian Immigration Consultant (RCIC-IRB) practice. She needs a professional, law-firm-style website that is compliant with CICC regulations, secure for handling sensitive legal documents, and optimized for converting visitors into consultation bookings and assessment submissions.

This is NOT a typical small business website — it's a regulated legal-services platform with strict compliance, security, and credibility requirements.

---

## Finalized Tech Stack

| Layer | Technology | Rationale |
|-------|-----------|-----------|
| Framework | **Next.js 15 (App Router)** | SSR/SSG, excellent SEO, server actions for secure form handling |
| CMS | **Sanity v3** | Client-editable content, real-time preview, customizable Studio |
| Styling | **Tailwind CSS + shadcn/ui** | Rapid development, accessible components, consistent design system |
| Database | **PostgreSQL (Neon or Supabase)** | Serverless Postgres for form submissions, lead management |
| File Storage | **Cloudflare R2** | Encrypted document storage, S3-compatible, no egress fees |
| Email | **Resend** | Transactional notifications for form submissions |
| Booking | **Calendly (embedded)** | Client manages availability, handles scheduling |
| Analytics | **GA4 + Google Tag Manager** | Conversion tracking, traffic analysis |
| Hosting | **Vercel** | Native Next.js hosting, edge functions, zero-config deploys |
| Language | **English only (v1)** | French/multilingual deferred to future version |

---

## Pages & Features Breakdown

### 1. Home Page
- Professional legal-tone hero with headline + subheadline
- 3 primary CTAs: **Book Consultation** / **Submit Assessment** / **Contact**
- Credibility section: education, RCIC status, "Verify on Public Register" link
- Services overview grid (links to full service pages)
- Testimonials section (placeholder until client has reviews)
- Trust indicators: Queen's University, Purdue, regulatory badges

### 2. About Page
- Professional bio of Mahrukh Shah
- **Education emphasis:**
  - Graduate Diploma — Immigration & Citizenship Law, Queen's University (2024)
  - MPH Epidemiology, Purdue University (2022)
  - Honours BSc Psychology & Statistics, York University (2020)
  - Honours BSc Biomedical Science, York University (2019)
- Messaging pillars: evidence-based preparation, strategic planning, honest risk assessment, documentation strategy
- Photo section (professional headshot)

### 3. Services Pages
Structured as a parent `/services` page with individual sub-pages for each category:

| Category | Sub-services |
|----------|-------------|
| **Temporary Residence** | Visitor visa (TRV) / eTA, Super Visa, Extensions & restoration, Study permits & extensions, PGWP, Work permits (LMIA, LMIA-exempt, open) |
| **Permanent Residence — Economic** | Express Entry (FSW/CEC/FST), PNPs, Regional pathways, Business/start-up |
| **Family Sponsorship** | Spouse/common-law/conjugal, Dependent children, Parents & grandparents |
| **Citizenship** | Applications, Eligibility planning |
| **Refusals & Appeals** | Refusal analysis, PFL responses, IAD appeals, Federal Court coordination |
| **Inadmissibility & Enforcement** | Misrepresentation, Criminal inadmissibility, ARC & removals, PRRA |
| **Refugee & IRB** *(activate post-license)* | RPD claims support, RAD appeal preparation |

**Sanity schema:** Each service = a document with title, slug, category, description, rich text content, FAQ, CTA. Client can add/edit/reorder.

### 4. Assessment Form (6-Step Lead Funnel)
Custom-built multi-step form:

| Step | Fields |
|------|--------|
| **Step 1** — Contact Info | Full name, email, phone, country of residence |
| **Step 2** — Category Selection | Dropdown/cards matching service categories above |
| **Step 3** — Urgency Timeline | When do you need this? (Immediate / 1-3 months / 3-6 months / 6+ months) |
| **Step 4** — Type of Help | New application / Refusal / Extension / Appeal / Other |
| **Step 5** — Risk Flags + Upload | Have you been refused before? Misrepresentation? Criminal history? + Optional file upload (PDF/images, max 10MB) |
| **Step 6** — Consent & Disclaimer | Privacy consent, no-guarantee acknowledgment, terms acceptance, submit |

**Technical details:**
- React Hook Form + Zod validation
- Progress indicator (step X of 6)
- Conditional logic (show/hide fields based on previous answers)
- File upload → Cloudflare R2 (server action, signed upload URL, never exposed publicly)
- On submit → save to PostgreSQL + send email notification via Resend to consult@guidemarkimmigration.ca
- Rate limiting + honeypot spam protection

### 5. Consultation Booking Page
- Calendly embed (30-min and 60-min consultation types)
- Clear notice: "A written consultation agreement is required before the meeting"
- Brief explanation of what to expect
- Pricing display (if client wants to show consultation fees)

### 6. Blog / Resources
- Blog listing page with search/filter by category
- Individual blog post pages (rich text from Sanity)
- Categories: News, Guides, Policy Updates, Case Studies
- SEO metadata per post (title, description, OG image)
- RSS feed

### 7. Contact Page
- Contact form (name, email, phone, message) → PostgreSQL + Resend notification to info@guidemarkimmigration.ca
- Display: email addresses, phone number
- Virtual practice note ("We serve clients across Canada virtually")
- Google reCAPTCHA v3 or Cloudflare Turnstile for spam protection
- Optional: embedded Google Maps (if client has a physical address)

### 8. Compliance Pages (static, Sanity-managed)
- **Privacy Policy** — Data collection, storage, third-party sharing, PIPEDA compliance
- **Terms of Use** — Website usage terms
- **Retainer Agreement Notice** — Explanation of engagement process
- **No-Guarantee Disclaimer** — Explicit statement that outcomes cannot be guaranteed
- **Identification Statement** — "Regulated Canadian Immigration Consultant" + RCIC-IRB number (placeholder until issued)
- **Public Register Link** — Link to https://college-ic.ca/protecting-the-public/find-an-immigration-consultant

---

## Data Security Architecture

### Document Upload Flow
```
Client browser → Next.js server action → generates signed R2 upload URL
                                        → client uploads directly to R2
                                        → metadata saved to PostgreSQL
                                        → notification email via Resend
```

### Security Requirements
- Files stored in **Cloudflare R2** (encrypted at rest, not publicly accessible)
- Access via **signed URLs** with expiration (e.g., 1 hour)
- Files NEVER stored in public web directory or CMS media library
- File type validation (PDF, JPG, PNG only) + size limit (10MB)
- Server-side virus scanning (optional, via ClamAV or Cloudflare Workers)
- Database stores metadata only (filename, upload timestamp, associated submission ID)
- R2 bucket: private, no public access, CORS restricted to guidemarkimmigration.ca

### Data Location
- R2: Cloudflare's nearest data center (can specify region hint for Canada)
- Database: Neon/Supabase (choose Canadian or US-East region)
- Hosting: Vercel edge (global CDN, server functions in nearest region)

---

## Analytics & Tracking

### GA4 Events to Track
- `consultation_booked` — Calendly booking completed
- `assessment_submitted` — Assessment form completed
- `contact_form_submitted` — Contact form submitted
- `assessment_step_completed` — Each step of the assessment funnel (for drop-off analysis)
- `cta_clicked` — Track which CTAs drive conversions

### GTM Setup
- GA4 tag
- Conversion events
- Calendly event listener (fires on booking)
- Form submission triggers

---

## Regulatory Compliance Checklist

- [ ] No guarantee language anywhere on the site ("guaranteed visa", "100% success")
- [ ] "Regulated Canadian Immigration Consultant" displayed clearly
- [ ] RCIC-IRB number placeholder (hidden until license issued, toggleable via Sanity)
- [ ] "Verify on Public Register" hyperlink to CICC
- [ ] Site does NOT resemble a travel agency
- [ ] Privacy Policy covering PIPEDA requirements
- [ ] No-guarantee disclaimer visible in footer and on assessment form
- [ ] Consultation agreement notice on booking page

---

## Ownership & Handoff Requirements

Upon completion, client receives:
- Full Vercel account admin access
- Full Sanity Studio admin access
- Cloudflare R2 bucket access
- Neon/Supabase database access
- All source code (GitHub repository transfer)
- Domain DNS management access
- Documentation: how to edit content, manage submissions, update compliance info
- Site must function independently without developer maintenance

---

## Similar Websites for Design Reference

### Direct Competitors (Immigration, Professional Tone)
- https://ceriseimmigration.ca/en/home/ — *client-provided*
- https://www.candoimmigration.ca/free-assessment — *assessment form reference*
- https://apniimmigration.ca/ — *client-provided*
- https://northvistaimmigration.com/ — *client-provided*
- https://www.canadim.com/ — excellent multi-step assessment + clean design
- https://www.bellissimolawgroup.com/ — polished corporate immigration law design
- https://www.sobirovs.com/ — modern dark-toned law-firm aesthetic
- https://www.canadavisa.com/ — industry benchmark for assessment funnels
- https://www.immigroup.com/ — step-by-step assessment tools

### Law Firm Design Inspiration (style only)
- https://www.torys.com/ — clean, minimal, whitespace-heavy premium legal aesthetic
- https://www.osler.com/ — excellent content hierarchy for legal services
- https://www.blakes.com/ — sophisticated dark-themed professional legal brand

### IRCC Reference (wording/logic)
- https://onlineservices-servicesenligne.cic.gc.ca/c2c/eapp
- https://www.canada.ca/en/immigration-refugees-citizenship/services/come-canada-tool.html

---

## Verification / Testing Plan

1. **Functional:** All forms submit correctly, data persists in DB, emails sent
2. **Security:** File uploads go to R2 only, signed URLs expire, no public access to documents
3. **Compliance:** No guarantee language, RCIC display toggleable, all compliance pages present
4. **Performance:** Lighthouse score 90+ on all pages, Core Web Vitals passing
5. **SEO:** All pages have proper meta tags, structured data, sitemap, robots.txt
6. **Analytics:** GA4 events fire correctly for all conversion actions
7. **Responsive:** Test on mobile, tablet, desktop
8. **Accessibility:** WCAG 2.1 AA compliance (keyboard nav, screen readers, contrast)
9. **Cross-browser:** Chrome, Firefox, Safari, Edge