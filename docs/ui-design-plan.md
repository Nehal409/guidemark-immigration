# Guidemark Immigration — UI Design System & Page Architecture

## Design Philosophy

**Target Positioning**: Between premium Bay Street law firm and typical immigration consultant.
Sophisticated enough to impress, warm enough to feel approachable. Every pixel should communicate: *"This is a serious, credentialed professional who genuinely cares about your outcome."*

**Core Principles**:
1. **Restraint signals confidence** — generous whitespace, no visual clutter
2. **Content hierarchy drives conversion** — guide the eye, don't overwhelm
3. **Consistency = professionalism** — one design language across every page
4. **Mobile-first** — 60%+ of immigration site traffic is mobile

---

## Design Tokens

### Color Palette

```
Primary (Navy):       #0C2340   — Headers, hero backgrounds, primary buttons
Primary Light:        #1A3A5C   — Hover states, secondary backgrounds
Secondary (Gold):     #C9A96E   — Accent highlights, icons, underlines, badges
Secondary Light:      #E8D5B0   — Subtle gold tints, card borders
Accent (Teal):        #2E8B8B   — Links, secondary CTAs, info callouts
Success:              #1B7A4A   — Form success, status indicators
Warning:              #D4A017   — Urgency indicators
Error:                #B91C1C   — Form errors, alerts

Background Primary:   #FFFFFF   — Main content areas
Background Warm:      #FAFAF7   — Alternating sections (warm off-white)
Background Dark:      #0C2340   — Dark sections (hero, CTA bands, footer)
Background Muted:     #F1F0EC   — Card backgrounds, form fields

Text Primary:         #1A1A2E   — Body copy
Text Secondary:       #4A5568   — Captions, metadata, helper text
Text On Dark:         #F5F5F0   — Text on navy backgrounds
Text Gold:            #C9A96E   — Accent text, labels on dark bg
```

### Typography

```
Heading Font:    "DM Serif Display" (Google Fonts) — gravitas, editorial quality
Body Font:       "Inter" (Google Fonts) — clean, highly readable, professional
Mono Font:       "JetBrains Mono" — code/legal reference numbers only

Scale (Desktop):
  Hero H1:       56px / 1.1 line-height / -0.02em tracking
  Page H1:       44px / 1.15
  Section H2:    36px / 1.2
  Card H3:       24px / 1.3
  Subhead H4:    20px / 1.4
  Body Large:    18px / 1.7
  Body:          16px / 1.7
  Small/Caption: 14px / 1.5
  Label:         12px / 1.4 / uppercase / 0.08em tracking

Scale (Mobile):
  Hero H1:       36px
  Page H1:       32px
  Section H2:    28px
  Card H3:       20px
  Body:          16px (unchanged)
```

### Spacing System

```
4px base unit (Tailwind default)
Section padding:    py-24 (96px) desktop / py-16 (64px) mobile
Container:          max-w-7xl (1280px) with px-6
Card padding:       p-8 (32px)
Component gap:      gap-6 (24px) standard / gap-8 (32px) between cards
Section gap:        space between sections = 0 (handled by section padding)
```

### Border & Shadow

```
Border radius:
  Buttons:       rounded-lg (8px)
  Cards:         rounded-xl (12px)
  Inputs:        rounded-lg (8px)
  Badges:        rounded-full

Shadows:
  Card rest:     shadow-sm (0 1px 2px rgba(0,0,0,0.05))
  Card hover:    shadow-lg (0 10px 15px rgba(0,0,0,0.1))
  Modal:         shadow-2xl
  Nav:           shadow-md (on scroll only)

Borders:
  Cards:         1px solid #F1F0EC (muted, barely visible)
  Inputs:        1px solid #D1D5DB → focus: 2px solid #2E8B8B
  Dividers:      1px solid #E5E7EB
  Gold accent:   2px solid #C9A96E (for emphasis borders)
```

### Motion

```
Transitions:     duration-300 ease-out (standard)
Hover lift:      transform: translateY(-2px) + shadow increase
Page enter:      fade-in + slide-up (subtle, 400ms, staggered)
Counter animate: count-up on scroll-into-view (stats section)
Progress bar:    smooth width transition (assessment form)
```

---

## Global Components

### Navigation (Sticky Header)

```
┌─────────────────────────────────────────────────────────────────┐
│ [Logo]  Home  About  Services▾  Resources  Contact    [Book]   │
│                                                     [Assess]   │
└─────────────────────────────────────────────────────────────────┘
```

**Behavior**:
- Transparent on hero → solid white + shadow-md on scroll
- Logo: "GUIDEMARK" wordmark in DM Serif Display + "Immigration Consulting" subtitle in Inter
- Services dropdown: mega-menu with 3-column grid of service categories
- Two CTAs (right side):
  - **Primary**: "Book Consultation" — gold background, navy text
  - **Secondary**: "Free Assessment" — outlined, navy border
- Mobile: hamburger → full-screen overlay with stacked links
- Phone number visible on desktop: small, top-right corner or above nav bar

### Footer

```
┌─────────────────────────────────────────────────────────────────┐
│  NAVY BACKGROUND (#0C2340)                                      │
│                                                                 │
│  [Logo]              Quick Links     Services       Contact     │
│  Tagline             Home            Temp Residence  Email      │
│                      About           Perm Residence  Phone      │
│  [RCIC Badge]        Services        Family Spons.              │
│  RCIC-IRB #R______   Resources       Citizenship    [Social]    │
│  Verify on Register  Contact         Refusals        LinkedIn   │
│                      Privacy Policy  Inadmissibility  Facebook  │
│                      Terms of Use                    Instagram  │
│                                                                 │
│─────────────────────────────────────────────────────────────────│
│  No-guarantee disclaimer text in small print                    │
│  "Regulated Canadian Immigration Consultant" identifier         │
│  © 2026 Guidemark Immigration Consulting Inc.                   │
│  Privacy Policy · Terms of Use · Retainer Agreement Notice      │
└─────────────────────────────────────────────────────────────────┘
```

**Design notes**:
- Gold accent line at the top of footer
- "Verify on Public Register" is a gold-colored link → CICC
- Disclaimer text: 14px, muted color, clearly visible but not prominent
- RCIC badge/number area: toggleable via Sanity (hidden until license issued)

### CTA Band (Reusable Section)

```
┌─────────────────────────────────────────────────────────────────┐
│            NAVY BG WITH SUBTLE DIAGONAL PATTERN                 │
│                                                                 │
│         Ready to Start Your Immigration Journey?                │
│     Book a consultation or submit your free assessment          │
│                                                                 │
│     [Book Consultation]     [Free Assessment]                   │
└─────────────────────────────────────────────────────────────────┘
```

Used between page content and footer on every page. Copy varies by page context.

---

## Page-by-Page Layout Architecture

---

### 1. HOME PAGE

The homepage has one job: establish credibility and drive visitors to either **book a consultation** or **submit an assessment**. Every section ladders up to that.

#### Section 1: Hero

```
┌─────────────────────────────────────────────────────────────────┐
│  FULL-WIDTH, NAVY GRADIENT BACKGROUND                           │
│  (subtle geometric pattern or Canadian landmark silhouette)     │
│                                                                 │
│       Navigate Your Canadian                                    │
│       Immigration Journey                                       │
│       with Confidence                            [Hero Image:   │
│                                                   Professional  │
│       Expert guidance from a Regulated Canadian   headshot or    │
│       Immigration Consultant backed by            abstract       │
│       evidence-based strategy.                    graphic]       │
│                                                                 │
│       [Book Consultation]  [Free Assessment →]                  │
│                                                                 │
│       ─── Trusted by families across Canada ───                 │
│       [Stat] [Stat] [Stat]                                      │
└─────────────────────────────────────────────────────────────────┘
```

**Design details**:
- H1 in DM Serif Display, 56px, white
- Subheadline in Inter, 20px, light gray
- Primary CTA: gold bg, navy text, large (px-8 py-4)
- Secondary CTA: white outline, arrow icon
- Mini stats row below CTAs (e.g., "RCIC Licensed" · "Queen's University" · "Evidence-Based Approach")
- Background: deep navy with subtle geometric mesh pattern (not a photo — avoids stock photo feel)

#### Section 2: Trust Bar

```
┌─────────────────────────────────────────────────────────────────┐
│  WARM OFF-WHITE BG                                              │
│                                                                 │
│  [Queen's Logo]  [Purdue Logo]  [RCIC Badge]  [CICC Badge]     │
│                                                                 │
│          "Verify credentials on the Public Register →"          │
└─────────────────────────────────────────────────────────────────┘
```

- Logos in grayscale, hover → full color
- Horizontal scrollable on mobile
- Small gold underline accent

#### Section 3: Services Overview

```
┌─────────────────────────────────────────────────────────────────┐
│  WHITE BG                                                       │
│                                                                 │
│  Our Immigration Services                                       │
│  Comprehensive support across every immigration pathway         │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                      │
│  │ [Icon]   │  │ [Icon]   │  │ [Icon]   │                      │
│  │ Temporary│  │ Permanent│  │ Family   │                      │
│  │ Residence│  │ Residence│  │ Sponsor  │                      │
│  │          │  │          │  │          │                      │
│  │ 2-line   │  │ 2-line   │  │ 2-line   │                      │
│  │ desc     │  │ desc     │  │ desc     │                      │
│  │          │  │          │  │          │                      │
│  │ Learn →  │  │ Learn →  │  │ Learn →  │                      │
│  └──────────┘  └──────────┘  └──────────┘                      │
│                                                                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                      │
│  │Citizenship│ │ Refusals │  │ Inadmiss │                      │
│  │          │  │ & Appeals│  │ -ibility │                      │
│  └──────────┘  └──────────┘  └──────────┘                      │
│                                                                 │
│              [View All Services →]                               │
└─────────────────────────────────────────────────────────────────┘
```

**Card design**:
- White bg, 1px muted border, rounded-xl, p-8
- Gold icon (custom line icons, 48px) at top
- H3 title in DM Serif Display, 24px
- 2-line description in Inter, 16px, text-secondary
- "Learn more →" link in teal
- Hover: lift + shadow-lg + gold top-border appears (2px)
- 3-column desktop, 2-column tablet, 1-column mobile

#### Section 4: Why Guidemark (Differentiators)

```
┌─────────────────────────────────────────────────────────────────┐
│  WARM OFF-WHITE BG (#FAFAF7)                                    │
│                                                                 │
│  [Left: Content]                    [Right: Image/Graphic]      │
│                                                                 │
│  Why Choose Guidemark?                                          │
│                                                                 │
│  ✓ Evidence-Based Strategy                                      │
│    Every application built on data and precedent                │
│                                                                 │
│  ✓ Honest Risk Assessment                                       │
│    Know your real chances before you invest                     │
│                                                                 │
│  ✓ Strategic Documentation                                      │
│    Meticulous preparation that officers trust                   │
│                                                                 │
│  ✓ Regulated & Accountable                                      │
│    Licensed RCIC-IRB — your investment is protected             │
│                                                                 │
│            [Book a Consultation →]                               │
└─────────────────────────────────────────────────────────────────┘
```

- Left-right split layout (60/40)
- Each point: gold checkmark icon, bold title, one-line description
- Right side: abstract graphic, office photo, or elegant illustration
- Mobile: stacked, image above or hidden

#### Section 5: Stats Counter

```
┌─────────────────────────────────────────────────────────────────┐
│  NAVY BG WITH GOLD ACCENT                                       │
│                                                                 │
│     [Stat 1]        [Stat 2]        [Stat 3]        [Stat 4]   │
│     RCIC             Queen's         100%             ★★★★★     │
│     Licensed         University      Client-First     Client    │
│                      Graduate        Approach         Rated     │
└─────────────────────────────────────────────────────────────────┘
```

- 4 stats in a row, centered
- Large number/icon in gold (DM Serif Display, 48px)
- Label beneath in white Inter, 14px uppercase
- Count-up animation on scroll
- Note: Use qualitative stats for now (RCIC, education, approach) — switch to quantitative (500+ applications) once client has data

#### Section 6: Testimonials

```
┌─────────────────────────────────────────────────────────────────┐
│  WHITE BG                                                       │
│                                                                 │
│  What Our Clients Say                                           │
│                                                                 │
│  ┌──────────────────────────────────────────────┐               │
│  │  ★★★★★                                       │               │
│  │  "Quote text here that is meaningful          │               │
│  │   and speaks to the quality of service..."    │               │
│  │                                               │               │
│  │  — Client Name, Service Type                  │               │
│  └──────────────────────────────────────────────┘               │
│                                                                 │
│  ← [dot indicators] →                                           │
│                                                                 │
│  [Read More Reviews on Google →]                                │
└─────────────────────────────────────────────────────────────────┘
```

- Carousel with 1 card visible at a time (large, impactful quotes)
- Card: white bg, subtle border, large quote mark icon in gold
- Stars in gold
- Auto-advance every 6s, pausable
- Placeholder state: "Reviews coming soon" with CTA to submit a review
- Once available: embed Google Reviews widget

#### Section 7: Assessment CTA

```
┌─────────────────────────────────────────────────────────────────┐
│  WARM OFF-WHITE BG                                              │
│                                                                 │
│  [Left side: Form preview graphic]   [Right side:]              │
│                                                                 │
│                                      Not Sure Where to Start?   │
│                                                                 │
│                                      Complete our free           │
│                                      assessment and we'll        │
│                                      identify the best pathway   │
│                                      for your situation.         │
│                                                                 │
│                                      ✓ Takes 5 minutes           │
│                                      ✓ No obligation             │
│                                      ✓ Personalized response     │
│                                                                 │
│                                      [Start Free Assessment →]   │
└─────────────────────────────────────────────────────────────────┘
```

#### Section 8: Blog/Resources Preview

```
┌─────────────────────────────────────────────────────────────────┐
│  WHITE BG                                                       │
│                                                                 │
│  Latest Immigration Updates                                     │
│                                                                 │
│  ┌─────────┐  ┌─────────┐  ┌─────────┐                         │
│  │ [Image] │  │ [Image] │  │ [Image] │                         │
│  │ Category│  │ Category│  │ Category│                         │
│  │ Title   │  │ Title   │  │ Title   │                         │
│  │ Date    │  │ Date    │  │ Date    │                         │
│  │ Excerpt │  │ Excerpt │  │ Excerpt │                         │
│  │ Read →  │  │ Read →  │  │ Read →  │                         │
│  └─────────┘  └─────────┘  └─────────┘                         │
│                                                                 │
│              [View All Articles →]                               │
└─────────────────────────────────────────────────────────────────┘
```

- 3 latest posts, card layout
- Category badge (gold bg, navy text, pill shape)
- Image aspect ratio: 16:9
- On hover: image slight zoom, title color → teal

#### Section 9: CTA Band → Footer

---

### 2. ABOUT PAGE

```
Sections:
1. Hero Banner — "About Guidemark" with subtle background
2. Bio Section — Left: professional photo (large, rounded-xl). Right: narrative bio text
3. Education Timeline — Vertical timeline with gold dots and connecting line
   - Graduate Diploma, Queen's University (2024)
   - MPH Epidemiology, Purdue University (2022)
   - Honours BSc Psychology & Statistics, York (2020)
   - Honours BSc Biomedical Science, York (2019)
4. Approach Section — 4 pillars as cards (evidence-based, strategic, honest, documentation)
5. Values/Mission Statement — centered text block, DM Serif Display, large
6. CTA Band → Footer
```

**Education Timeline Design**:
```
     ●─── 2024 ──────────────────────────────────
     │    Graduate Diploma — Immigration &
     │    Citizenship Law
     │    Queen's University
     │
     ●─── 2022 ──────────────────────────────────
     │    Master of Public Health — Epidemiology
     │    Purdue University
     │
     ●─── 2020 ──────────────────────────────────
     │    Honours BSc — Psychology & Statistics
     │    York University
     │
     ●─── 2019 ──────────────────────────────────
          Honours BSc — Biomedical Science
          York University
```

- Gold dots, navy connecting line
- Each entry fades in on scroll
- University names in DM Serif Display
- Degree names in Inter bold

---

### 3. SERVICES PAGES

#### Parent Page: /services

```
1. Hero — "Our Immigration Services" + brief intro
2. Service Category Grid — 6 cards (matching home grid but larger)
   Each card: icon, title, 3-4 bullet points of sub-services, "Explore →"
3. "Not sure which service?" CTA → Assessment form
4. CTA Band → Footer
```

#### Individual Service Page: /services/[category]

```
1. Breadcrumb: Home > Services > [Category]
2. Hero — Category title + brief description
3. Sub-services Accordion/Grid
   - Each sub-service: expandable section with description, eligibility, FAQ
4. Related Services sidebar (desktop) / section (mobile)
5. "Ready to apply?" CTA block with:
   - [Book Consultation] [Start Assessment]
6. FAQ Section (collapsible, schema.org markup)
7. CTA Band → Footer
```

**Sub-service Card Design**:
```
┌─────────────────────────────────────────────────────────────┐
│  Study Permits & Extensions                                  │
│                                                              │
│  Pursue your education at a Canadian designated learning     │
│  institution (DLI). We help with initial applications,       │
│  extensions, and conditions.                                 │
│                                                              │
│  Key requirements:                                           │
│  • Letter of acceptance from a DLI                           │
│  • Proof of financial support                                │
│  • Clean background                                          │
│                                                              │
│  [Learn More →]                      [Book Consultation →]   │
└─────────────────────────────────────────────────────────────┘
```

---

### 4. ASSESSMENT FORM PAGE

The crown jewel. This is where conversion happens.

#### Page Layout

```
┌─────────────────────────────────────────────────────────────────┐
│  NAVY HERO (short)                                              │
│  Free Immigration Assessment                                    │
│  Tell us about your situation and we'll identify the best path  │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│  WHITE BG, CENTERED FORM CONTAINER (max-w-2xl)                  │
│                                                                 │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │  Progress: ████████░░░░░░░░░░░░░  Step 2 of 6          │    │
│  │                                                         │    │
│  │  ① ── ②● ── ③ ── ④ ── ⑤ ── ⑥                         │    │
│  │  Info  Category  Timeline  Help  Details  Submit        │    │
│  │                                                         │    │
│  │  ─────────────────────────────────────────────────      │    │
│  │                                                         │    │
│  │  What type of immigration service                       │    │
│  │  are you looking for?                                   │    │
│  │                                                         │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │    │
│  │  │ [Icon]   │  │ [Icon]   │  │ [Icon]   │             │    │
│  │  │Temporary │  │Permanent │  │ Family   │             │    │
│  │  │Residence │  │Residence │  │Sponsorship│            │    │
│  │  └──────────┘  └──────────┘  └──────────┘             │    │
│  │                                                         │    │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐             │    │
│  │  │Citizenship│ │ Refusal/ │  │  Other   │             │    │
│  │  │          │  │ Appeal   │  │          │             │    │
│  │  └──────────┘  └──────────┘  └──────────┘             │    │
│  │                                                         │    │
│  │           [← Back]           [Continue →]               │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                 │
│  ┌─ Sidebar / Below ──────────────────────────────────────┐    │
│  │  ✓ 5-minute completion time                             │    │
│  │  ✓ No obligation                                        │    │
│  │  ✓ Response within 24 hours                             │    │
│  │  ✓ Your information is secure                           │    │
│  │  🔒 Protected by [encryption icon]                      │    │
│  └────────────────────────────────────────────────────────┘    │
└─────────────────────────────────────────────────────────────────┘
```

**Step-by-Step Design**:

| Step | Design Pattern |
|------|---------------|
| Step 1: Contact | Standard form fields (name, email, phone, country dropdown) |
| Step 2: Category | Clickable icon cards (3x2 grid) — selecting one highlights it with gold border |
| Step 3: Timeline | Radio cards with icons (clock variants showing urgency) |
| Step 4: Help Type | Radio cards (New / Refusal / Extension / Appeal / Other) |
| Step 5: Risk + Upload | Toggle questions (Yes/No pills) + drag-and-drop file upload zone |
| Step 6: Consent | Checkboxes with expandable legal text + Submit button |

**Form UX Details**:
- Progress bar: gold fill on navy track
- Step indicators: numbered circles connected by lines, completed = gold filled
- Each step title in DM Serif Display
- Smooth slide transition between steps (300ms)
- "Back" button always available (except step 1)
- Validation: inline, shows on blur, red border + error message
- File upload: dashed border zone, drag-and-drop + click, shows file name + size after upload
- Final submit: large gold button, loading spinner, success → green checkmark + confirmation message
- Success state: "Thank you! We'll review your assessment and respond within 24 hours."

---

### 5. CONSULTATION BOOKING PAGE

```
1. Short Hero — "Book a Consultation"
2. What to Expect Section
   - 3 step cards: (1) Book → (2) Agreement → (3) Meet
   - Clear notice: "A written consultation agreement is required before the meeting"
3. Consultation Types — 2 cards side by side:
   ┌──────────────────┐  ┌──────────────────┐
   │  30-Minute        │  │  60-Minute        │
   │  Initial Consult  │  │  Strategy Session │
   │                   │  │                   │
   │  Best for:        │  │  Best for:        │
   │  • Quick questions │  │  • Complex cases  │
   │  • Eligibility    │  │  • Full strategy  │
   │                   │  │                   │
   │  [$X]             │  │  [$X]             │
   │  [Book Now →]     │  │  [Book Now →]     │
   └──────────────────┘  └──────────────────┘
4. Calendly Embed (full-width, styled to match site)
5. FAQ Section (What happens after booking? Can I reschedule? etc.)
6. CTA Band → Footer
```

---

### 6. BLOG / RESOURCES

#### Listing Page: /resources

```
1. Hero — "Immigration Resources & Updates"
2. Category Filter Bar — pill buttons: All | News | Guides | Policy | Case Studies
3. Search Bar — with search icon, debounced
4. Post Grid — 3 columns desktop, 2 tablet, 1 mobile
   Each card:
   ┌─────────────────────────┐
   │  [Featured Image 16:9]  │
   │  [Category Badge]       │
   │  Article Title Here     │
   │  Mar 15, 2026 · 5 min   │
   │  First 2 lines of...   │
   │  Read More →            │
   └─────────────────────────┘
5. Pagination (numbered, not infinite scroll)
6. Newsletter CTA sidebar/section
7. Footer
```

#### Post Page: /resources/[slug]

```
1. Breadcrumb: Home > Resources > [Category] > [Title]
2. Article Header:
   - Category badge
   - H1 title (DM Serif Display, 44px)
   - Date · Read time · Author
3. Featured Image (full-width within content container)
4. Article Body — max-w-3xl, rich text with:
   - Custom styled headings, blockquotes, lists
   - Callout boxes (blue for info, gold for tips)
   - Table styling
5. Share buttons (LinkedIn, X, copy link)
6. Related Posts (3 cards)
7. Assessment CTA section
8. Footer
```

---

### 7. CONTACT PAGE

```
1. Hero — "Get in Touch"
2. Two-column layout:

   [Left: Contact Form]              [Right: Contact Info]
   Name                              Email
   Email                             consult@guidemarkimmigration.ca
   Phone                             info@guidemarkimmigration.ca
   Message (textarea)
                                     Phone
   [reCAPTCHA/Turnstile]             +1 (xxx) xxx-xxxx
   [Send Message →]
                                     Virtual Practice
                                     We serve clients across
                                     Canada through secure
                                     virtual consultations.

                                     Office Hours
                                     Mon-Fri: 9am - 5pm EST

3. Optional: Google Maps embed (if physical address)
4. CTA Band → Footer
```

---

### 8. COMPLIANCE PAGES (Privacy, Terms, etc.)

```
Simple, clean legal content layout:
1. Page title (H1, DM Serif Display)
2. Last updated date
3. Table of contents (sticky sidebar on desktop)
4. Rich text content with proper heading hierarchy
5. Footer
```

- max-w-3xl content width
- Clear section numbering
- No decorative elements — pure readability

---

## Responsive Breakpoints

```
Mobile:       < 640px   (sm)   — Single column, stacked everything
Tablet:       640-1024px (md)  — 2-column grids, collapsible nav
Desktop:      1024-1280px (lg) — Full layout
Wide:         > 1280px  (xl)   — Centered container, no wider than 1280px
```

---

## Key UI Interactions

| Interaction | Behavior |
|------------|----------|
| Nav scroll | Transparent → white bg + shadow at 50px scroll |
| Service cards | Lift on hover, gold top-border slides in |
| Assessment steps | Slide left/right with 300ms ease |
| Stats | Count-up animation on viewport entry |
| Testimonials | Auto-carousel, 6s interval, dot indicators |
| FAQ accordion | Smooth height animation, rotate chevron |
| Form inputs | Border color transition on focus, floating labels |
| CTA buttons | Scale(1.02) + shadow on hover |
| Blog images | Subtle zoom on card hover |
| Page transitions | Fade-in on route change (Next.js) |

---

## Accessibility Requirements

- All interactive elements: visible focus rings (2px teal outline, 2px offset)
- Color contrast: WCAG AA minimum (4.5:1 body text, 3:1 large text)
- Gold on navy: verified AA compliant
- Skip-to-content link (visible on focus)
- All images: descriptive alt text
- Form labels: always visible (no placeholder-only fields)
- Error messages: announced via aria-live
- Keyboard navigation: full tab order through all interactive elements
- Reduced motion: respect prefers-reduced-motion media query

---

## Page Priority & Implementation Order

| Priority | Page | Rationale |
|----------|------|-----------|
| 1 | Home Page | First impression, main conversion driver |
| 2 | Assessment Form | Primary lead generation tool |
| 3 | Services (parent + sub-pages) | SEO cornerstone, service discovery |
| 4 | About Page | Credibility builder |
| 5 | Contact Page | Essential for inquiries |
| 6 | Consultation Booking | Revenue driver |
| 7 | Blog/Resources | SEO + authority building |
| 8 | Compliance Pages | Required but low-traffic |

---

## Design Reference Summary

**What we're borrowing from each reference**:
- **Sobirovs**: Navy + gold palette, serif/sans-serif pairing, service card design, overall sophistication level
- **Torys/Osler/Blakes**: Whitespace philosophy, restraint, content hierarchy, premium feel
- **North Vista**: Multi-step conversational assessment form pattern
- **Bellissimo**: Trust indicators (media logos, Google reviews), sticky contact info
- **Canadim**: Service pathway cards, clear category organization

**What we're deliberately avoiding**:
- Stock photography (use abstract graphics, custom illustrations, or real photos)
- Newsletter popups on load
- Floating sticky forms
- Overcrowded navigation
- WhatsApp as primary contact
- Generic sans-serif-only typography
- Any guarantee language or travel-agency aesthetic
