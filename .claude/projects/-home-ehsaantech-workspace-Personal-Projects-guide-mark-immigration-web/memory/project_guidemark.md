---
name: Guidemark Immigration Project
description: Next.js immigration consulting website for Guidemark — tech stack, architecture, and key decisions
type: project
---

Immigration consulting website for a new RCIC (Regulated Canadian Immigration Consultant).

**Client**: Guidemark Immigration Consulting Inc.

**Tech Stack**:
- Next.js 16 with App Router, TypeScript
- Tailwind CSS v4 (CSS-first config)
- shadcn/ui (base-nova style, uses @base-ui/react — NO `asChild` prop on components)
- Lucide React for icons (no brand icons available — LinkedIn/Facebook/Instagram not in lucide)
- Fonts: DM Serif Display (headings via `font-heading`), Inter (body via `font-sans`), JetBrains Mono (mono)
- Package manager: npm

**Key Architecture Decisions**:
- `buttonVariants` extracted to `@/lib/button-variants.ts` to avoid server/client boundary issues (shadcn button.tsx has "use client" directive)
- Design tokens defined as CSS custom properties in globals.css (navy, gold, teal palette)
- Utility classes: `container-site` (max-w-7xl centered), `section-padding` (responsive py)
- Reusable CTA Band component at `@/components/cta-band`
- Home page sections split into individual components under `src/components/home/`

**Design**: Navy (#0C2340) + Gold (#C9A96E) palette, premium professional feel. Detailed UI plan at `docs/ui-design-plan.md`.

**Why:** Building a credibility-focused site for a new immigration consultant. Evidence-based positioning, not volume-based.

**How to apply:** Follow the design plan closely. All content is hardcoded during UI phase — CMS/Sanity integration comes later.
