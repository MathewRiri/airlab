# AIRLAB Website — Design & Build Specification

A complete brief for rebuilding the AIRLAB Nairobi website. Covers positioning, information architecture, design tokens, typography, layout, components, page-by-page content structure, the content model, and SEO requirements.

---

## 1. Overview

**Organisation:** AIRLAB — the AI research lab hosted at the Kenya School of Government (KSG), Lower Kabete, Nairobi, Kenya.
**Partnership:** A joint initiative of **Cyberpro Foundation** and the **Kenya School of Government**.
**What it does:** Applied AI safety and security research, public-sector AI deployment support, and training/fellowship programmes for Africa.

**Positioning statement:** An independent research lab inside Kenya's public service that tests how AI systems behave before they reach citizens, publishes what it finds, and trains the people who deploy them.

**Primary audiences (design for all four):**

1. Government and policy leaders — ministries, counties, regulators, procurement officers
2. Researchers and academics — evaluation, benchmarks, publication
3. Funding and industry partners — collaboration, sponsorship, vendor accountability
4. Students and emerging AI talent — fellowship, training, entry into the field

**Tone of voice:** Direct, evidence-first, institutionally credible, never hype. Short declarative sentences. Concrete nouns (ministries, counties, procurement, benchmarks) rather than abstractions ("the AI landscape"). No marketing superlatives.

**Primary conversion:** the enquiry form at `/contact` (framed as "start a conversation" / "bring us a problem worth researching").

---

## 2. Site map

| Route | Page | Purpose |
|---|---|---|
| `/` | Home | Position the lab, prove it with pillars, themes, programmes, insights |
| `/research` | Research | Six research themes, method, publications |
| `/public-sector` | Public sector | Engagement model and services for institutions |
| `/programmes` | Programmes & training | Fellowships, executive courses, convenings |
| `/insights` | Insights index | All published briefs, notes and analysis |
| `/insights/:slug` | Insight article | Long-form article page |
| `/about` | About | Why the lab exists, principles, structure |
| `/team` | Team & governance | Research, fellows, secretariat, accountability |
| `/contact` | Contact | Enquiry form, location, response expectations |

**Global header nav:** Research · Public sector · Programmes · Insights · About — plus a persistent **Work with us** button to `/contact`.
**Mobile nav** adds: Team & governance, Contact.

---

## 3. Colour

Three-colour system: white, deep navy, cyan. Blue is the action colour. Nothing else.

### 3.1 Light theme (default)

| Token | HSL (source of truth) | Hex (approx.) | Use |
|---|---|---|---|
| `background` | `0 0% 100%` | `#FFFFFF` | Page background |
| `foreground` | `217 66% 12%` | `#0A1A33` | Default body text |
| `primary` | `217 66% 12%` | `#0A1A33` | Headings, dark sections, primary buttons, footer |
| `primary-foreground` | `0 0% 100%` | `#FFFFFF` | Text on navy |
| `secondary` | `196 100% 47%` | `#00B0F0` | Cyan accent: eyebrows on dark, icons on dark, glows, small markers |
| `secondary-foreground` | `217 66% 12%` | `#0A1A33` | Text on cyan buttons |
| `accent` | `224 76% 48%` | `#1D4FD7` | Action blue: links, eyebrows on light, icon strokes, focus ring |
| `accent-foreground` | `0 0% 100%` | `#FFFFFF` | Text on blue |
| `muted` | `210 40% 96%` | `#F1F5F9` | Alternate section background, quiet panels |
| `muted-foreground` | `215 18% 42%` | `#586E7E` | Body copy, secondary text, meta |
| `border` | `214 32% 91%` | `#E1E7EF` | Hairlines, card borders, dividers |
| `input` | `214 32% 89%` | `#DAE2EC` | Form field borders |
| `ring` | `196 100% 47%` | `#00B0F0` | Focus ring |
| `destructive` | `0 72% 51%` | `#DE2626` | Form validation errors only |
| `radius` | `8px` | — | All cards, buttons, images, inputs |

**Theme colour meta:** `#0A1931`.

### 3.2 Dark theme (defined, not surfaced)

| Token | HSL |
|---|---|
| `background` | `217 66% 8%` |
| `foreground` | `0 0% 100%` |
| `card` | `217 60% 11%` |
| `primary` | `0 0% 100%` |
| `primary-foreground` | `217 66% 12%` |
| `secondary` | `196 100% 47%` |
| `accent` | `217 91% 66%` |
| `muted` | `217 40% 16%` |
| `muted-foreground` | `215 20% 70%` |
| `border` | `217 33% 22%` |
| `input` | `217 33% 22%` |

### 3.3 Colour rules

- **Navy is structure, cyan is spark, blue is action.** Never use cyan for body text on white (contrast fails); cyan is for small accents on navy, icon strokes on dark, and the tiny dot/glow details.
- **Blue (`accent`) is the only link colour.** All text links, "Read more" arrows and eyebrows on light backgrounds are `#1D4FD7`.
- **Section rhythm alternates backgrounds:** white → navy → white → light grey (`muted`) → white → grey → white. Never two adjacent sections with the same fill.
- **Dark sections** use white headings, `white/60`–`white/65` body, `white/12`–`white/25` hairlines, cyan eyebrows and icons.
- Tints: `secondary/10`–`secondary/15` for blurred radial glows, `accent/10`–`accent/15` for badge fills and focus rings.
- Chart ramp (if data viz is added): `#00B0F0`, `#0A1A33`, `#1D4FD7`, `#586E7E`, `#65C8F6`.

---

## 4. Typography

### 4.1 Families

| Role | Family | Weights | Notes |
|---|---|---|---|
| Headings / display | **Manrope** | 400, 500, 600, 700, 800 | All h1–h6, logo, numerals, eyebrow labels |
| Body / UI | **DM Sans** | 400, 500, 700 + italic 400 | Paragraphs, buttons, labels, nav, forms |

Load from Google Fonts:

```
https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,400;0,9..40,500;0,9..40,700;1,9..40,400&family=Manrope:wght@400;500;600;700;800&display=swap
```

Fallback stack for both: `ui-sans-serif, system-ui, sans-serif`.

### 4.2 Base rules

- Body: 16px, line-height **1.65**, colour `foreground`.
- Headings: colour `primary`, line-height **1.08**, letter-spacing **-0.025em**, weight 700 by default; **h1 is weight 800 with -0.035em tracking**.
- Antialiased rendering, `text-size-adjust: 100%`.
- Selection highlight: cyan at 28% opacity.
- Sentence case everywhere except eyebrow labels and small tags (uppercase).

### 4.3 Type scale

| Element | Size (mobile → desktop) | Weight | Tracking | Line height |
|---|---|---|---|---|
| Hero h1 | 2.3rem → 3rem (sm) → 3.35rem (lg) | 800 | -0.035em | 1.08 |
| Page h1 (sub-pages) | 2.1rem → 2.7rem (sm) → 3rem (lg) | 800 | -0.035em | 1.08 |
| Article h1 | 2rem → 2.5rem (sm) | 800 | -0.035em | 1.08 (leading-tight) |
| Section h2 | 1.75rem → 2.1rem (sm) → 2.35rem (md) | 700 | -0.025em | 1.08 |
| Sub-page section h2 | 1.7rem → 2rem (sm) | 700 | -0.025em | 1.08 |
| CTA band h2 | 1.7rem → 2.15rem (sm) | 700 | -0.025em | 1.08 |
| Card / item h3 | 1.02rem – 1.2rem | 700 | -0.025em | snug |
| Lead paragraph | 1.02rem → 1.125rem (sm) | 400 | normal | relaxed (1.625) |
| Body paragraph | 0.98rem – 1rem | 400 | normal | relaxed |
| Small body / card copy | 0.875rem | 400 | normal | relaxed |
| Meta / date | 11px | 400 | normal | — |
| Eyebrow label | 11px | 600 | **0.2em**, uppercase | — |
| Form label | 12px | 600 | 0.12em, uppercase | — |
| Small tag / badge | 10px | 600 | 0.1em, uppercase | — |
| Stat number | 1.5rem | 800 | -0.035em | — |
| Stat caption | 12px | 400 | 0.12em, uppercase | — |

**Measure:** hero and page leads cap at ~`max-width: 42rem`; intro paragraphs at ~`36rem`; body copy in cards ~full card width. Never let a paragraph run wider than 75 characters.

---

## 5. Layout system

### 5.1 Container

- Max width **1180px**, centred.
- Horizontal padding: **20px** (mobile), **32px** (≥640px).
- Every section's inner content sits in this container.

### 5.2 Vertical rhythm

| Context | Padding |
|---|---|
| Standard section | 64px top/bottom (mobile), 96px (≥768px) |
| Page hero (sub-pages) | 56px (mobile), 80px (≥768px) |
| Hero (home) | 56px (mobile), 80px (≥768px) |
| Partner strip | 28px top/bottom |
| Footer | 56px (mobile), 64px (≥768px) |
| CTA band inner | 48/28px (mobile), 56/48px (≥640px) |

Space between a section heading block and its grid: **48px** (`mt-12`). Between heading and supporting paragraph: 16–24px. Cards use **20px** gaps (`gap-5`), or **1px hairline gaps** for the "joined panel" pattern.

### 5.3 Grid patterns

| Pattern | Definition |
|---|---|
| Split hero | `lg:grid-cols-[1.04fr_0.96fr]`, gap 48–64px |
| Split 90/110 | `lg:grid-cols-[0.9fr_1.1fr]` — image + text, or label + copy |
| Split 85/115 | `lg:grid-cols-[0.85fr_1.15fr]` — about / contact |
| Three-up | `md:grid-cols-3`, gap 20px |
| Two-up | `md:grid-cols-2`, gap 20px |
| Themes | `sm:grid-cols-2 lg:grid-cols-3`, gap 20px |
| Footer | `md:grid-cols-[1.4fr_1fr_1fr_1fr]`, gap 40px |
| Numbered row | `md:grid-cols-[70px_1fr_1fr]` (research) or `[80px_1fr_1.6fr]` (structure), gap 32–40px |

**Joined-panel pattern:** a wrapper with `rounded-lg`, `overflow-hidden`, `bg-border` (or `bg-white/12` on navy) and `gap-px` on the grid. Children are opaque cells, so the 1px wrapper colour becomes the divider lines. Used for: home pillars (navy), featured insights (light), about principles (light).

### 5.4 Breakpoints

`sm: 640px` · `md: 768px` · `lg: 1024px` (no custom breakpoints beyond Tailwind defaults).

### 5.5 Elevation & shape

- Radius: 8px on cards, buttons, images, inputs, panels.
- Borders: 1px `border` on all cards and images. No drop shadows on cards.
- The only shadow in the system: hero floating location card — `0 20px 45px -28px rgba(10,25,49,0.55)`.
- Decorative glows: absolutely positioned circles (`460px`, `288px`) filled `secondary/10`–`secondary/15`, `blur-3xl`, `pointer-events-none`, offset beyond the section edge.

---

## 6. Components

### 6.1 Header

- Sticky, `top-0`, `z-50`, background `background/90` with `backdrop-blur-md`, 1px bottom border.
- Height 64px (mobile) / 76px (desktop).
- Logo: "AIRLAB" in Manrope 800, ~1.4rem, -0.04em tracking, plus a small "NAIROBI" label in 10px uppercase 0.18em tracking, muted, hidden below 640px.
- Nav links: 14px, medium, `foreground/75`, hover and active state `accent`.
- CTA: primary button, "Work with us" + up-right arrow, hidden below 768px.
- Mobile: 40×40 bordered icon button toggling a full-width panel of stacked links, each with a trailing arrow and a hairline divider.

### 6.2 Buttons

| Variant | Spec |
|---|---|
| Primary | `bg-primary`, white text, 14px semibold, radius 8px, padding 12px 24px, inline flex + 8px gap, hover `bg-primary/90` |
| Ghost | transparent, 1px `border`, `primary` text, hover `border-primary/40` + `bg-muted` |
| Cyan (on navy) | `bg-secondary`, navy text, hover `bg-secondary/90` |
| Outline-on-navy | transparent, `border-white/25`, white text, hover `bg-white/10` |
| Text link | 14px semibold `accent`, + trailing up-right arrow 16px, hover underline |

All buttons: icon 16px, never more than one icon, sentence-case labels.

### 6.3 Eyebrow label

11px, 600, uppercase, 0.2em tracking. Colour `accent` on light backgrounds, `secondary` on navy. Frequently numbered: `01 / What we do`, `02 / Research`, `03 / Programmes`, `04 / Insights`.

### 6.4 Cards

- **Theme card:** white, 1px border, radius 8px, 24px padding. Blue 20px icon at top, h3 16px bold after 20px, body 14px muted. Hover: border becomes `accent/40`.
- **Programme card:** white, 1px border, 24–28px padding, flex column. Eyebrow type label, h3, summary, then a bottom meta row separated by a top hairline with 14px icons (calendar, pin, people).
- **Insight card:** cell inside a joined panel; eyebrow category + 11px date, h3 (16–18px, snug), excerpt, then a "Read" link with arrow pinned to the bottom.
- **Numbered card:** number top-left (12px bold, 0.1em tracking, accent) and icon top-right, h3 after 24px, body 14px.

### 6.5 Badges / pills

`rounded-full`, 10px semibold uppercase 0.1em, padding 4px 10px. Status mapping:

| Status | Style |
|---|---|
| Applications open | `bg-secondary/15 text-accent` |
| Upcoming | `bg-accent/10 text-accent` |
| By invitation / Closed | `bg-muted text-muted-foreground` |

Tags on articles: `bg-muted`, muted text, same pill geometry.

### 6.6 Lists

- **Bullet list (in prose):** disc, 20px left padding, 8px item spacing.
- **Dot list (feature lists in cards):** 4px cyan dot, 12px left offset, 14px muted text, above a top hairline.
- **Numbered rows:** hairline-separated rows with a 2-digit number, a title, and a description across three columns.

### 6.7 Forms

- White card, 1px border, radius 8px, 24–32px padding.
- Two-column field grid at ≥640px, 20px gaps.
- Label above field: 12px semibold uppercase 0.12em, navy.
- Input: full width, 1px `input` border, radius 8px, padding 10px 14px, 14px text; placeholder `muted-foreground/70`; focus → `border-accent` + `ring-2 ring-accent/15`.
- Errors: 12px `destructive`, 6px below the field.
- Submit: primary button, full width on mobile, spinner + "Sending" while in flight, disabled at 60% opacity.
- Success state replaces the form with a card: eyebrow "Received", h3 "Thank you — your enquiry is with us.", explanation, and a "Send another enquiry" text link.

### 6.8 Imagery

- Photos sit in a 1px bordered box, radius 8px, `object-cover`.
- Hero image: 300px tall (mobile) / 420px (desktop).
- About image: 280px / 380px, lazy-loaded.
- Overlay card on the hero image: white card, 1px border, 16px padding, pinned bottom-left on desktop with 32px negative offsets, containing a blue map-pin icon and 14px copy.
- Icons: Lucide, 16–20px, 1.5px stroke. Blue on light, cyan on navy.

---

## 7. Page specifications

### 7.1 Home (`/`)

1. **Hero** — white, bottom hairline, cyan glow top-right.
   - Eyebrow: `• Nairobi, Kenya · Kenya School of Government` (cyan dot + accent text)
   - H1: "Research that makes AI safe enough to trust in public hands."
   - Lead: "AIRLAB is the AI research lab hosted at the Kenya School of Government, in partnership with Cyberpro Foundation. We test how AI systems behave inside African public institutions, publish what we find, and train the people who deploy them."
   - Buttons: primary "Explore the lab" (anchor to `#pillars`), ghost "Our research areas" (anchor to `#research`)
   - Stat row (top hairline, 3 columns): **3** Research pillars · **6** Active themes · **1** National lab
   - Right: bordered photo + floating "Hosted at the Kenya School of Government, Lower Kabete, Nairobi" card
2. **Partner strip** — hairline bottom. "A joint initiative of" (eyebrow) · **Kenya School of Government** | **Cyberpro Foundation** · right-aligned 12px line: "Independent applied research, hosted inside Kenya's public service training institution."
3. **About intro** — white, split 90/110 (image left, copy right on desktop; copy first on mobile).
   - Eyebrow "The lab"; H2 "A trusted place for Africa to test AI before it reaches citizens."
   - Two paragraphs on the evidence gap; link "How AIRLAB is structured" → `/about`
4. **Pillars** — **navy** section, joined 3-cell panel with hairline dividers.
   - Eyebrow `01 / What we do` (cyan); H2 "Three pillars, one mandate: safe AI in public hands."
   - Right-aligned 14px note: "Research without deployment stays theoretical. Deployment without research becomes risk. We run both, and train the people who carry them forward."
   - Cells: **01** AI safety & security research (shield) → `/research` · **02** Public-sector AI deployment (landmark) → `/public-sector` · **03** Training, fellowships & convening (graduation cap) → `/programmes`. Each cell: number + icon row, title after 40px, body, "Read more" in cyan that fades in on hover.
5. **Research themes** — `muted` background. Eyebrow `02 / Research`; H2 "Six themes we are actively researching."; right note "Each theme pairs technical evaluation with the governance questions institutions actually face." Six white cards (2-up tablet, 3-up desktop) with blue icons; closing link "Explore the research programme" → `/research`.
6. **Programmes teaser** — white. Eyebrow `03 / Programmes`; H2 "Building the people who will hold AI accountable."; three programme cards pulled live from content; link "See all programmes".
7. **Featured insights** — `muted`. Eyebrow `04 / Insights`; H2 "Evidence, published openly."; joined 3-cell panel of the three latest insights; link "All insights".
8. **CTA band** — white section wrapping a navy panel with a cyan glow.
   - Eyebrow "Collaborate" (cyan); H2 "Bring us a problem worth researching."; body about working with ministries, regulators, universities and companies.
   - Buttons: cyan "Partner with AIRLAB" → `/contact`; outline-on-navy "Read our research" → `/research`.

**SEO:** title "AIRLAB | AI Safety & Security Research Lab in Nairobi, Kenya"; description covering host institution, partnership, research/deployment/training; keywords for AI research lab Kenya, AI safety Africa, AI governance, KSG, Cyberpro; canonical `/`; `ResearchOrganization` JSON-LD with address (Kenya School of Government, Lower Kabete, Nairobi, KE), `parentOrganization` = KSG + Cyberpro Foundation, `knowsAbout` = AI safety, AI security, AI governance, public sector AI, responsible AI.

### 7.2 Research (`/research`)

1. **Page hero** — white, bottom hairline. Eyebrow "Research"; H1 "Six questions we think matter most for AI in Africa."; lead about pairing technical evaluation with governance questions.
2. **Themes** — hairline-divided rows (`70px 1fr 1fr`): number, title + description, and a "What we measure" column (11px uppercase label + 14px list). Themes:
   01 Adversarial robustness & model assurance · 02 African language model evaluation · 03 Public-sector data governance · 04 Agentic systems & human oversight · 05 AI security in critical infrastructure · 06 AI supply chain assurance. Each carries a "measures" line (e.g. attack success rates, hallucination rate, re-identification risk).
3. **Method** — navy section. Eyebrow "Method" (cyan); H2 "How the work gets done."; four columns on `white/20` top hairlines: Red-teaming · Benchmark construction · Field pilots · Policy translation.
4. **Outputs** — `muted`. H2 "Publications and frameworks."; two-up publication cards (type label, date, title, summary, authors, download link); link to insights; empty state card when nothing is published. Closing link "Propose a research collaboration" → `/contact`.
5. **CTA band.**

### 7.3 Public sector (`/public-sector`)

1. **Page hero** — Eyebrow "Public sector"; H1 "Adoption with evidence attached."; lead on what institutions actually need to know.
2. **Engagement model** — white. H2 "Four stages, each useful on its own."; four bordered cards (2-up): Readiness & problem framing · Controlled pilot · Independent evaluation · Oversight design. Each: number + icon, title, body ending in a concrete output.
3. **What institutions get** — navy, split 90/110. H2 "Independent work, documented clearly enough to act on."; right column is a hairline-divided list of four offers: Pre-procurement assurance · Red-teaming & failure testing · Evaluation of live pilots · Policy and oversight support.
4. **Working with us** — `muted`, narrow (`max-w-3xl`). H2 "Start with a scoping conversation."; paragraph promising a short no-cost conversation; link "Request a scoping conversation" → `/contact`.
5. **CTA band.**

### 7.4 Programmes (`/programmes`)

1. **Page hero** — Eyebrow "Programmes"; H1 "Building the people who will hold AI accountable."
2. **Programme list** — two-up bordered cards from content: type eyebrow + status pill on one row, title, summary, description, spacer, then a bottom meta row with calendar/pin/people icons.
3. **Who it is for** — `muted`, split 90/110. H2 "Public managers, researchers and the people in between."; two paragraphs (executive courses for directors/technical leads/procurement; fellowship for early-career African researchers); link "Ask about a programme".
4. **CTA band.**

### 7.5 Insights index (`/insights`)

1. **Page hero** — Eyebrow "Insights"; H1 "Evidence, published openly."; lead "Policy briefs, field notes and analysis from the lab, written for people who have to make a decision about an AI system."
2. **Index** — two-up joined panel of insight cards: category eyebrow + date · read time, title, excerpt, "Read the policy brief" link. Empty state card when nothing is published.
3. **CTA band.**

### 7.6 Insight article (`/insights/:slug`)

Single reading column, **max-width 48rem**, 56–80px vertical padding.

1. Back link "← All insights" (12px uppercase 0.14em, accent).
2. Category eyebrow + date · read time.
3. H1 (2rem → 2.5rem, 800).
4. Standfirst/excerpt, 1.02rem muted.
5. Byline bar between two hairlines: author name (14px medium navy, left) and tag pills (right).
6. **Markdown body** at 0.98rem:
   - `h2` 20px bold navy, 40px above
   - `h3` 16.8px bold navy, 32px above
   - `p` 16px above, 1.625 line height, muted
   - `ul` disc / `ol` decimal, 20px left padding, 8px item spacing
   - `strong` semibold navy
   - `blockquote` 2px cyan left border, 16px padding, italic, navy
   - `a` accent, underlined with 4px offset
7. Closing panel (`muted` fill): "Working on a related question?" + link "Start a conversation".
8. CTA band.

**SEO:** title `{Article title} | AIRLAB`; description from the excerpt; `og:type=article`; canonical `/insights/{slug}`; 404 when the slug does not exist.

### 7.7 About (`/about`)

1. **Page hero** — Eyebrow "About"; H1 "An independent research lab inside Kenya's public service."; lead on the Cyberpro × KSG partnership and the Lower Kabete campus.
2. **Why the lab exists** — white, split 85/115. H2 "The gap between adoption and evidence."; three paragraphs (fast adoption vs assurance capacity; what a lab hosted by a public institution can do; deliberately applied work).
3. **How we work** — `muted`. H2 "Four principles that shape every engagement."; 2×2 joined panel: Publish what we find · Hosted, not captured · Evidence before opinion · African context first.
4. **Structure** — white. H2 "Who does what."; hairline-divided numbered rows (`80px 1fr 1.6fr`): Director's office · Research team · Fellows & affiliates · Secretariat. Link "Team and governance".
5. **CTA band.**

### 7.8 Team & governance (`/team`)

1. **Page hero** — Eyebrow "Team & governance"; H1 "A small lab with a wide network."
2. **Groups** — three bordered cards: Research · Fellows · Secretariat. Each: blue icon, title, description, then a dot list of focus areas above a top hairline.
3. **Accountability** — `muted`, split 90/110. H2 "Responsibility is written down."; two paragraphs on the responsibility matrix, ethics review, data handling and pre-publication sharing with institutions; link "Join the fellowship".
4. **CTA band.**

### 7.9 Contact (`/contact`)

Two columns, split 85/115 (copy left, form right), 56–80px vertical padding.

- Eyebrow "Contact"; H1 "Start a conversation with the lab."
- Lead: "Tell us what you are working on. We read every message and route it to the right person in the research or programme team."
- Below a top hairline, two icon rows: **AIRLAB** — Kenya School of Government, Lower Kabete, Nairobi, Kenya (map pin); **Response time** — "We aim to reply within three working days." (clock).
- A `muted` panel: "Before you write" — for evaluation requests, tell us which system, who it serves, and what decision you are trying to make.
- **Form fields:** Name · Email (two-up), Organisation · Role (two-up), Area of interest (select), Message (textarea, 5 rows). Interests: Research collaboration · Public-sector partnership · Fellowship or training · Media enquiry · General enquiry.
- Validation: name ≥ 2 chars, valid email, interest required, message ≥ 20 chars.

---

## 8. Content model

### Insight
| Field | Type | Notes |
|---|---|---|
| title | text | required |
| slug | text | required, URL segment |
| category | select | Policy brief · Field note · Analysis · Research note · Announcement |
| excerpt | text | 1–2 sentence standfirst |
| body | long text | Markdown |
| author | text | defaults to "AIRLAB Research" |
| published_date | date | sorted newest first |
| read_time | text | e.g. "6 min read" |
| cover_image | URL | optional |
| tags | list of text | shown as pills |
| featured | boolean | |

### Publication
title (required) · output_type (required: Policy brief · Working paper · Report · Framework · Dataset) · summary · authors · topics (list) · published_date · download_url · featured.

### Programme
title (required) · programme_type (required: Fellowship · Executive course · Convening · Residency) · summary · description · duration · location · audience · status (Applications open · Upcoming · By invitation · Closed) · display_order (number).

### Enquiry
name (required) · email (required) · organisation · role · interest (required: the five interests above) · message (required) · status (new · in review · responded, defaults to new).

---

## 9. SEO requirements

- **One `<h1>` per page**, descriptive and question- or claim-shaped. Section headings are `h2`, card titles `h3`.
- **Per-page metadata:** unique title (≤ 60 chars where possible, pattern `Page topic | AIRLAB`), meta description (140–160 chars, naming the host institution and Nairobi), 5–10 keywords, `og:title`, `og:description`, `og:type` (`website` for home, `article` for interior pages), canonical URL.
- **Structured data:** `ResearchOrganization` JSON-LD on the home page (name, description, postal address, parent organisations, `knowsAbout`).
- **Keyword territory:** AI research lab Kenya · AI safety Africa · AI security research Nairobi · responsible AI Kenya · AI governance Africa · public sector AI Kenya · AI policy research Kenya · AI assurance Africa · AI fellowship Kenya · AI governance course Kenya · AI procurement Kenya · Kenya School of Government AI.
- **Semantics:** `<article>` for publications and insight cards; `<section>` per band; `<nav aria-label>` for header/footer nav; descriptive `alt` text on every image (e.g. "AIRLAB researchers reviewing AI model evaluation results together").
- **Publishing:** submit a sitemap and confirm crawlability once the domain is live.

---

## 10. Responsive behaviour

| Viewport | Behaviour |
|---|---|
| < 640px | Single column; hero image below copy; header CTA hidden (mobile menu instead); stat row stays 3-up; cards stack; form full-width submit |
| 640–767px | Two-up card grids; hero h1 at 3rem; hero image 420px |
| 768–1023px | Three-up card grids, split sections become 2-col, mobile nav still active, desktop CTA appears at 768px |
| ≥ 1024px | Full desktop layout, 4-column footer, split heroes at 1.04/0.96 |
| ≥ 1180px | Container stops growing; margins absorb extra width |

**Rules:** no horizontal scroll at any width; tap targets ≥ 40px; body text never below 14px; images crop with `object-cover`, never distort.

---

## 11. Accessibility & performance

- Text contrast: navy on white and white on navy both exceed WCAG AA; muted `#586E7E` on white passes AA for body text; never use cyan for text on white.
- Visible focus: `border-accent` + `ring-2 ring-accent/15` on inputs, `outline-ring/50` globally.
- Form labels are real `<label for>` elements, not placeholders alone; errors are text, not colour-only.
- Icon-only buttons (mobile menu) carry `aria-label` and `aria-expanded`.
- Decorative glows are `pointer-events-none` and `aria-hidden`.
- Images below the fold are lazy-loaded; only the hero image is eager.
- Single font request covering both families; preconnect to `fonts.gstatic.com`.
- Aim: LCP under 2.5s on 3G-class mobile, CLS near zero (fixed image heights), no layout shift from fonts.

---

## 12. Build checklist

- [ ] Design tokens defined for both light and dark themes
- [ ] Manrope + DM Sans loaded once, mapped to heading/body roles
- [ ] Container 1180px with 20/32px gutters
- [ ] Header sticky with mobile panel; footer with four columns and copyright
- [ ] Nine routes built with the section order above
- [ ] Alternating white / navy / grey section rhythm on every page
- [ ] CTA band closes every interior page except contact
- [ ] Enquiry form validates, saves and shows the confirmation state
- [ ] Per-page titles, descriptions, keywords, canonical and JSON-LD
- [ ] One h1 per page, ordered h2/h3 beneath
- [ ] No horizontal scroll at 375px, 768px, 1180px, 1470px
- [ ] Sitemap submitted and indexing confirmed after launch
