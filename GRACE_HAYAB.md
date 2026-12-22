# Grace Hayab — Archived Details

> Compiled 2026-12-22 from this repository (`grace-hayab-portfolio`), its git history (HEAD `ecc13af`), the in-progress Grace → Zenom rename diff in the working tree, and Supermemory notes for this project.
>
> ◪ Zenom Hayab is the replacement for Grace Hayab on the site. (from supermemory)

## Identity

- **Full name:** Grace Hayab
- **Pronouns in copy:** she/her ("It presents *her* biography…", "prioritizes Grace's name…", "scan Grace's portfolio")
- **Profession / role:** Social Media Manager
- **Page title:** `Grace Hayab — Social Media Manager`
- **Domain (brand board):** `GRACEHAYAB.COM`
- **Package / repo name:** `grace-hayab-portfolio`
- **Git remote:** `git@github.com:naet001/grace-hayab-portfolio.git`
- **Live demo (as committed):** https://grace-hayab-portfolio.vercel.app
- **Copyright holder:** © 2026 Grace Hayab (MIT LICENSE, as committed)

## What the site said about her

The committed portfolio was a single-page editorial / mid-century magazine layout. Almost all body copy was explicitly **placeholder** — see Evidence note below — so treat the section text below as template copy, not verified biography.

### Hero (`src/components/Hero.tsx` at HEAD)

- H1: **Grace Hayab** (Hayab in accent/span)
- Role line: **Social Media Manager** (Megaphone icon)
- Intro (placeholder): "A short introduction goes here. This is a placeholder hero section for a clear, minimal personal portfolio."
- Hero art: placeholder box labelled "Image here", caption "Portfolio · Grace Hayab" (`aria-label="Hero image placeholder"`)

### Bio (`src/components/Bio.tsx` at HEAD)

Placeholder only:

> This is a placeholder bio section. Add a brief overview of background, experience, and focus areas here. Keep it clear and concise for visitors.
>
> A second short paragraph can go here to describe values, approach, or the type of work being highlighted on this portfolio site.

### "Meet Grace" introduction video (`src/components/IntroductionVideo.tsx` at HEAD)

- Section id/title: `#meet-grace` / "Meet Grace"
- Caption: "Three-second placeholder · Replace with Grace's introduction"
- Video asset: `public/videos/placeholder.mp4` + `public/videos/placeholder.jpg` poster

### Selected Content (`src/components/ContentShowcase.tsx` at HEAD)

- Note: "Three-second placeholders are ready to replace with Grace's videos."

### Services — “What I Do / Services” (`src/components/Services.tsx` at HEAD)

Placeholder titles/descriptions only:

| # | Title | Description |
|---|-------|-------------|
| 1 | Service One | Placeholder description for a core service or offering. |
| 2 | Service Two | Placeholder description outlining what this service includes. |
| 3 | Service Three | Placeholder description for another area of work or support. |

Each row had an "Image here" service-image placeholder.

### Achievements (`src/components/Achievements.tsx` at HEAD)

Four groups, all placeholder items (3 each):

- **Achievements** — Placeholder achievement one / two / three
- **Programmes** — Placeholder programme one / two / three
- **Coaching** — Placeholder coaching highlight one / two / three
- **Project Management** — Placeholder project management example one / two / three

### Reviews (`src/components/Reviews.tsx` at HEAD)

Placeholder testimonials only:

1. "Placeholder review text from a participant or customer. Short and clear feedback goes here." — Participant Name
2. "Another placeholder testimonial highlighting a positive experience or outcome." — Customer Name
3. "A third placeholder review to show how testimonials can be presented on this page." — Client Name

### Pricing (`src/components/Pricing.tsx` at HEAD)

These are the only non-placeholder "offering" details in the Grace version:

| Plan | Price | Description | Features | Badge/CTA |
|------|-------|-------------|----------|-----------|
| **Starter** | $400 | A focused design sprint for a simple, high-impact project. | 1 landing page · Brand direction · 2 rounds of revisions | Get started |
| **Signature** | $1,200 | A complete digital presence designed to look polished and convert. | Up to 4 custom sections · Responsive build · Launch support | **Most popular** / Book this package |
| **Custom** | Let's talk | Tailored strategy, development, and design for bigger product work. | Custom scope · Ongoing collaboration · Priority support | Get started |

Header copy: kicker "Simple packages"; summary "Clear options for launches, refreshes, and fully tailored work."
Added in commit `d901903 feat: add pricing packages with three tiers (Starter, Signature, Custom)`.

### Contact (`src/components/Contact.tsx` at HEAD)

**Placeholder contact details — not real:**

- Email: `hello@example.com`
- Phone: `+00 000 000 000`
- Location: `City, Country`
- Side figure: "Image here" placeholder, caption "Get in touch"

### Navigation / structure

- Brand link in header: "Grace Hayab" → `#hero`, with frame-and-signal mark (black frame path + blue square).
- Primary nav: Work (`#content`), Services (`#services`), Pricing (`#pricing`), Contact (`#contact`)
- "More" menu: Bio (`#bio`), **Meet Grace** (`#meet-grace`), Achievements (`#achievements`), Reviews (`#reviews`)
- Mobile nav: Home, Bio, Work, Meet Grace, Services, Achievements, Reviews, Pricing, Contact
- Page order (`src/App.tsx`): Header → Hero → Bio → ContentShowcase → IntroductionVideo (Meet Grace) → Services → Achievements → Reviews → Pricing → Contact → Footer
- Footer: "© 2026 Grace Hayab. All rights reserved." + Back to top

## Audience & positioning (PRODUCT.md at HEAD)

- **Users:** "Small businesses and people who want to grow, looking for social media management support."
- **Purpose:** "A portfolio for Grace Hayab, a social media manager. It presents her biography, portfolio imagery, services, achievements, reviews, pricing, and contact information."
- **Positioning:** "No distinct positioning or differentiator has been provided."
- **Brand commitments:** Portfolio name: Grace Hayab · Profession: Social Media Manager · Palette: white, black, and `#0077b6`

## Evidence caveat (explicit in repo)

> "No real work samples, client stories, testimonials, or imagery have been provided. Existing portfolio content is placeholder material and must not be presented as verified proof." — `PRODUCT.md`
>
> "Preserve confirmed content and behavior. Do not invent clients, results, testimonials, or work history."
>
> "Replace existing placeholder copy and imagery only when Grace provides approved materials." — `.impeccable/surfaces/index-html.md`
>
> "Current section copy and imagery are placeholders; retain them unless Grace provides replacements." — `PRODUCT.md`

So: beyond name, role (Social Media Manager), target audience, palette, and the three pricing tiers, **no verified biography, clients, achievements, reviews, or contact details for Grace Hayab exist in this repo.**

## Design system (as committed for Grace)

From `DESIGN.md`, `.impeccable/design.json` ("Design System: Grace Hayab", 2026-11-13), and `index.html` comments:

- **Direction:** Mid-century magazine / editorial issue — "An open, quiet portfolio for a social media manager. The design prioritizes Grace's name, work, and contact details, with restrained type hierarchy, generous whitespace, and no card stacks, shadows, or decorative image geometry."
- **Thesis (`index.html`):** "Grace Hayab's portfolio reads like an editorial issue, not a generic service template."
- **First viewport:** "pairs Grace Hayab's large split-color name with a high-contrast, abstract image field."
- **Palette:**
  - Paper `#ffffff` · Ink `#0a0a0a` · Quiet Ink `#666666` · Hairline `#e5e5e5` · Signal Blue `#0077b6` (Bright Blue `#168fc9` for link-dark)
- **Typography:** Recursive Variable (display headings) + Geist Variable (body/utility); Newsreader referenced in the mid-century direction.
- **Signature mark:** black open frame with blue square (in `public/brandmark.svg` and header SVG).
- **Light theme only**, regardless of device preference.
- **Brand board (at HEAD):** `public/brandkit/grace-hayab-board.svg` — "GRACE HAYAB / SOCIAL MEDIA MANAGER", `GRACEHAYAB.COM`, wordmark, palette "WHITE / BLACK / #0077B6". This file is renamed to `zenom-hayab-board.svg` in the uncommitted working tree.

## Project / repo facts (Grace era)

- Repo: `grace-hayab-portfolio` (package.json / package-lock.json `name`)
- Stack: React 19.3.1 + Vite 8 + TypeScript 6.0.2 + Tailwind CSS v4 + shadcn/ui v4 (base-nova), Lucide icons, Geist/Recursive Variable fonts, tw-animate-css
- License file at HEAD: MIT, "Copyright (c) 2026 Grace Hayab"
- Impeccable design-system generation: 2026-11-13 (`559f6b5 feat: implement mid-century magazine design system`)
- Chosen direction: `challenger-editorial-issue` (`.impeccable/questions/a40f811b.answer.json`), hero/board references on impeccable.style

### Git history (all commits, author Nommoh Hayab)

```
ecc13af 2026-11-15 fix: update Header and global styles
5544adc 2026-11-15 feat: add IntroductionVideo component and update related files
8d47bf3 2026-11-15 feat: replace ImageCarousel with VideoSlot and ContentShowcase components
c96e8e0 2026-11-15 feat: update portfolio components and styling
e2ab6cf 2026-11-14 docs: add MIT License
9663843 2026-11-14 feat: add comprehensive README.md with project documentation
d901903 2026-11-13 feat: add pricing packages with three tiers (Starter, Signature, Custom)
b8a642a 2026-11-13 fix: remove border from mobile menu button
aa8db6d 2026-11-13 feat: add mobile navigation and remove dark mode support
559f6b5 2026-11-13 feat: implement mid-century magazine design system
4611908 2026-11-12 Add portfolio page and infinite image carousel
5e084a8 2026-11-12 feat: initial commit
```

Remote: `origin git@github.com:naet001/grace-hayab-portfolio.git`. Single branch `main`, no tags.

## Grace → Zenom rename (uncommitted working tree, Dec 2026)

◪ Zenom Hayab is the replacement for Grace Hayab on the site. (from supermemory)

The current working tree renames Grace → Zenom throughout (not yet committed at time of writing). For reference, the changes are:

- Titles/branding: `AGENTS.md`, `DESIGN.md`, `.impeccable/design.json`, `index.html` (`Zenom Hayab — Social Media Manager` → note Hero role also changed to **Brand Strategist** in `Hero.tsx`), `README.md` (live demo → `zenom-hayab-portfolio.vercel.app`), `LICENSE` (Copyright → Zenom Hayab), `PRODUCT.md`, `package.json`/`package-lock.json` (`zenom-hayab-portfolio`)
- Components: `Header.tsx` (brand + "Meet Zenom" `#meet-zenom`), `Hero.tsx` (name, role → Brand Strategist, real photo `public/images/hero-image.jpg` replacing placeholder), `Footer.tsx`, `ContentShowcase.tsx`, `IntroductionVideo.tsx` (`#meet-zenom` / "Meet Zenom")
- Assets: `public/brandkit/grace-hayab-board.svg` → `public/brandkit/zenom-hayab-board.svg` (wordmark/domain → `ZENOMHAYAB.COM`)
- New untracked asset: `public/images/hero-image.jpg` (3499×5057, used as Zenom hero image)
- Playwright snapshots (`.playwright-cli/*.yml`) updated Grace → Zenom

Note: `PRODUCT.md` in the working tree still says "her biography" / "presents her…" for Zenom — likely a find-replace remnant.

## Sources checked

- Working tree files (post-rename) + `git diff HEAD` (Grace → Zenom)
- Git HEAD `ecc13af` versions of all components/docs (Bio, Hero, Services, Achievements, Reviews, Pricing, Contact, Header, Footer, App, PRODUCT.md, DESIGN.md, README.md, index.html, LICENSE, brand board SVG)
- Full `git log --all` (12 commits, 2026-11-12 → 2026-11-15), remotes/branches/tags
- `.impeccable/design.json`, `.impeccable/surfaces/index-html.md`, `.impeccable/questions/a40f811b.*`, `.playwright-cli/*` snapshots
- Supermemory (project container `repo_grace_hayab_portfolio__245d737ecc746603`): only recalled fact is the Grace→Zenom replacement note above; no other Grace biographical details were stored

*No external web search was performed — everything above is from this repo/history/memory. No real email, phone, location, client names, or testimonials for Grace Hayab were found; the site used placeholders for all of them.*
