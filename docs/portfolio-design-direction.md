# Portfolio Design Direction — Ukashatu Abdullahi

**Status:** proposal for review · **Date:** 2026-12-02 · **Implementation:** not started
**Inputs:** [`portfolio-audit.md`](./portfolio-audit.md), [`project-inventory.md`](./project-inventory.md), [`portfolio-content-plan.md`](./portfolio-content-plan.md), the 7 screenshots in `references/`, and [emmabostian/developer-portfolios](https://github.com/emmabostian/developer-portfolios).

This document proposes three visual directions, recommends one, and specifies that one down to page layouts, design tokens and components. Every sample sentence about a project in this document comes from verified audit evidence. Where a real fact is still missing (titles, dates, availability), it is marked **TBD** rather than invented.

---

## 1. The brief, restated

| | |
|---|---|
| **Subject** | A full-stack engineer whose strongest work is backend and financial systems: double-entry ledgers, payment orchestration, event-driven notifications, KYC/AML, a telecom billing and charging platform, and the frontends that operate them. |
| **Audience** | Engineering managers, staff engineers and technical recruiters at fintech, payments and platform companies. They skim on mobile first, then read one or two case studies properly on desktop. |
| **Primary job** | Make someone believe, within a minute, that Ukashatu can be trusted with systems where data must be correct. Then let them verify it in the case studies. |
| **The hard constraint** | Most of the best work has **no screenshots to show**: it is backend-only, or it is employment work that must be described without code or screens. The design cannot depend on product imagery the way most portfolios do. |

That last constraint drives the whole direction. A screenshot grid would leave the strongest work as grey placeholder boxes. The design needs a visual language that can show **systems**, not screens.

---

## 2. Reference study

### 2.1 The seven screenshots in `references/`

| # | Reference | Worth borrowing | Leave behind |
|---|---|---|---|
| 1 | Dark hero with a "skills.toml" terminal panel and a stats row ("7+ years", "20+ projects") | Clear two-column hero; one primary and one secondary action; a status line for availability | **Skill percentage bars** (they measure nothing); the fake terminal; a **stats row of numbers we can't verify**; tracked-out uppercase mono labels everywhere; purple glow wash |
| 2 | Projects grid with a "Filter by technology" pill wall above screenshot cards | Filtering exists and is visible at the top of the catalogue | A **wall of 17 technology pills** as the main filter; cards that are only screenshots, with no title, stack or purpose visible |
| 3 | Code-editor hero (`profile.ts`, file tree, `pnpm test` output) | The idea of presenting an engineer in their own medium; a calm, readable code surface | Invented output ("142 passed", "3 regions") that would be **fabricated** in our case; editor-window chrome as decoration |
| 4 | Architecture topology hero: Browser → API → Worker → Postgres, with dashed links and "Fig. 01" caption | **The strongest idea in the set:** a system diagram as the hero, with figure captions that explain it. It fits a backend engineer exactly. | Generic boxes that describe no real system; a page-wide grid background; a **metrics row** (p95, uptime, requests/day) we have no evidence for; acid-lime accent on near-black (a common default) |
| 5 | Editorial serif name ("Jordan Reyes") with a terracotta italic, and a numbered list of 3 projects with one-line outcomes | Confidence of a type-led hero; projects described as **outcomes in one sentence** | Terracotta + serif + italic accent word (a recognisable default); numbering of items that aren't a sequence; outcome claims with invented scale ("40-country") |
| 6 | Your category index: 5 categories, each with a thumbnail and one-line description | **The taxonomy itself** (adopted in §8); a category index as a way into the work | Generic AI-rendered "server stack" imagery and mismatched dashboard thumbnails |
| 7 | Your project card sketch: category chip, preview, name, description, technology stack with icons, engineering concepts, links | **The card's information architecture** (adopted and extended in §9.3) | Uppercase section labels; generic outline icons standing in for real technology marks; a large empty preview area |

### 2.2 What the developer-portfolios list teaches

The repository is an alphabetical, unranked index of **2,125 portfolios**. I sampled it two ways: by data, and by viewing 7 entries in Chrome on 2026-12-02. Five are well known; two are tagged backend, systems or platform.

- **Most portfolios are built the same way.** 877 of the 2,125 (about 41%) are hosted on Framer, Vercel, Netlify or GitHub Pages subdomains, and a large share follow the same few templates.
- **Backend portfolios are rare.** Only 68 entries (about 3%) mention "backend" in their role tag.

| Portfolio | What it looks like | Take | Leave |
|---|---|---|---|
| **brittanychiang.com** | Deep navy. A sticky left column (name, title, scroll-spy nav, social icons) beside a scrolling right column. Experience rows have a date gutter and teal tech pills; hovering a row highlights it and dims its neighbours. Projects show small screenshot thumbnails and links to a full archive. | Dated experience rows; the **project archive** page; hover that **answers the pointer** by focusing one row | The overall layout: it's one of the most-copied portfolios, so it reads as a template |
| **delba.dev** | Light and text-first with a serif. A one-line job-seeking status plus a "Let's talk" button, then plain bulleted work lists. No visuals. | Restraint; the **availability line** at the very top (only if you confirm it) | Too sparse for a systems engineer whose work needs explaining |
| **paco.fyi** | Light **bento grid**: a serif hero with italic accent words and an emoji, a pixel-art avatar, ruled experience rows, and a large product screenshot tile. The shell-prompt logo is the only terminal touch. | **Ruled rows for experience and contact**: dates left, organisation right | Italic accent words (a default tell); bento tiles left empty |
| **leerob.com** | Dark, serif body text, link-list "notes" and dated blog rows beside a large commissioned illustration | Dated rows with tabular dates | Writing-led; not a fit for a project catalogue |
| **asmussen.tech** | Fully terminal-styled: monospace everywhere, a file-tree home (`posts/`, `projects.md`) and a blinking cursor | — | Exactly the "unnecessary terminal" look you asked to avoid |
| **edmund.novyrix.com** *(tagged "Systems Architect")* | Warm cream with an orange haze; a huge condensed uppercase headline; a hero of **abstract nodes joined by an orange traced path** over contour lines | Confirms that a traced path reads instantly as "systems" | Its nodes are decorative and stand for no real system; cream plus orange is a common default (see §5.11 for how B differs) |
| **alekseialeinikov.com** *(tagged "Platform & Cloud Engineer")* | Dark green with gold serif, photo sidebar, server-room photo, glass panels and a **stats row** ("12K+", "40%", "5×") | — | Luxury styling plus a stats row; also a warning for Direction C (§6), whose green-and-gold palette reads the same way |

**What this means for you:** backend and systems portfolios mostly either look like everyone else's or decorate themselves with abstract "systems" imagery. Almost none draw **real** architectures. That is the gap Direction B is aimed at.

### 2.2b Second study: how backend portfolios present projects (2026-12-03)

Seven more entries from the list, chosen from those tagged backend, distributed systems or platform, and viewed in Chrome with the focus on the **project catalogue and case-study pages**.

| Portfolio | How projects are presented | Take | Leave |
|---|---|---|---|
| **hafiq.dev** *(Backend & API, DevSecOps)* | `/projects` grid of text cards: a provenance chip ("Enterprise"), a date range, a 3–4 line description and text tech tags capped with "+n". Case studies at `/projects/<slug>` are short: **Context → Architecture → Key decisions → Execution**, with each decision as a bold lead plus one sentence. | The case-study rhythm, especially for employer work that can't show code (Ratel); **"+n" caps on tags**; a provenance chip on every card; "Back to all projects" | No visuals at all: every card looks the same, so nothing helps you scan |
| **jaisondavid.in** *(Backend & Distributed Systems)* | One long section of cards, each a 10-line paragraph, then a row of **full-colour logos with no names**, then GitHub and demo buttons | Source and demo links as separate, clearly labelled buttons | **Unlabelled logos**: the Kafka and MySQL marks are hard to identify. Paragraph cards can't be scanned. Unverifiable scale claims ("100,000+ requests per second") |
| **ashlesh.co.in** *(Backend, Distributed Systems & AI)* | A **wall of 22 tag buttons** as filters, with no counts and no URL state. Cards show tags, a title, a one-liner and a "show_details()" expander | An **"In progress" status badge** on unfinished work | The tag wall, which is reference 2's mistake again; mono "code-speak" labels; a particle background |
| **cargdev.io** *(Senior Full Stack, Distributed Systems)* | Neon gradient name, a cartoon avatar, a "LeetCode statistics" row on the home page | — | A stats row standing in for evidence of the work |
| **aliyounes.dev** *(Systems & Full Stack)* | A personal, writing-led page: photos around the edges, writing listed before projects | Warmth and a single clear column | Not a catalogue model |
| **hiendao.dev** *(Backend)* | The whole site is hidden behind a "Mission control" splash screen | — | Gating the content behind a gimmick |
| **dustinvk.com** *(Platform, Backend)* | Redirected to another domain while loading; not assessed | — | — |

**What this changes in the catalogue build:**
1. **Logos always carry their names.** Every tile has its visible name beside it, and the "+n" on a card says which technologies it stands for (screen readers get the full list).
2. **Cards show one visual that differs per project.** Every card has its own architecture preview, which fixes the "every card looks the same" problem without screenshots.
3. **Provenance and status sit on the card.** Internship, employment, team or personal, plus "In progress" where it's true.
4. **Case studies follow a fixed, short rhythm.** Overview → Problem and solution → Architecture → Stack → Concepts → Implementation → Decisions → Testing and delivery → Links, with every section left out when there is nothing verified to say.
5. **Filters are a short, counted row of categories**, kept in the URL, never a tag wall.

### 2.3 Rules that follow from the references

1. **No fabricated numbers.** No stats rows, skill percentages, uptime figures or fake test output. Numbers appear only where they're verified, such as test-file counts in a case study.
2. **Show the system, not a screenshot of it.** Diagrams of real architectures carry the visual weight.
3. **Filter by what the work is (category), not by a wall of tools.** Technology filtering exists, but you reach it from a technology chip, not a pill wall.
4. **Every decorative device must carry information.** Captions explain figures; colour means something; numbering appears only on real sequences.

---

## 3. Three directions at a glance

| | **A · Statement** | **B · Signal Path** *(recommended)* | **C · Intaglio** |
|---|---|---|---|
| **Idea** | The site as a precise financial statement: ruled, tabular, calm | The site as a set of engineering drawings: each project is a system you can trace | The site as a security-printed instrument, like a banknote or share certificate |
| **Mood** | Light, exacting, quiet | Dark, technical, lucid | Dark, ornamental, premium |
| **Signature** | Ledger-ruled project table with debit/credit-style columns | One real payment traced through a real system in the hero; the same diagram language on every card | A unique engraved rosette (guilloché) generated for each project |
| **Risk** | Too quiet for the "futuristic" brief; close to the newspaper default | Must not drift into the generic "topology with fake metrics" look of reference 4 | Reads as luxury or crypto; heavy SVG; hardest to make accessible |

---

## 4. Direction A — Statement

**Concept.** Your strongest theme is correctness of money, and financial statements have a visual vernacular of ruled columns, tabular figures, account codes and balanced totals. Direction A turns that into a light, highly typographic site. It is the opposite of the dark developer default.

### Palette and tokens
| Token | Hex | Role | Contrast |
|---|---|---|---|
| `paper` | `#F1F3F1` | Background: cool statement paper, deliberately *not* cream | — |
| `ink` | `#15201C` | Text: green-black ledger ink | 15.0:1 |
| `ink-muted` | `#56635E` | Secondary text | 5.6:1 |
| `rule` | `#C9D1CD` | Ruled lines | decorative |
| `credit` | `#1F6B4F` | Links, active filter, positive state | 5.8:1 |
| `debit` | `#A8322A` | Used only for errors and "failure scenario" content | 6.0:1 |

### Typography
- **Newsreader** (display, using its optical sizes) for headlines; it's a text-oriented serif, not a fashion serif.
- **Public Sans** for UI and body, with tabular figures for every number.
- **IBM Plex Mono** only for code and identifiers.

### Hero
```
┌────────────────────────────────────────────────────────────────────┐
│ Ukashatu Abdullahi                       Work  Experience  About   │
├────────────────────────────────────────────────────────────────────┤
│ Statement of work                                                  │
│                                                                    │
│ Backend systems where every                                        │
│ transaction has to add up.                                         │
│ ──────────────────────────────────────────────────────────────────── │
│ System                      Built with         Guarantees          │
│ Double-entry ledger         NestJS, Postgres   Balanced, immutable │
│ Payment orchestration       NestJS, Postgres   Idempotent, verified│
│ Notification engine         Kafka, RabbitMQ    Retried, dead-lettered│
│ ════════════════════════════════════════════════════════════════════ │
└────────────────────────────────────────────────────────────────────┘
```
- **Navigation:** a plain text bar; the active page is underlined in `credit` green.
- **Project catalogue:** a ruled table on desktop (System · Category · Stack · Guarantees · Links); category filters as tabs on the table header; each row expands in place to show a preview.
- **Project card:** on mobile a row becomes a card; on desktop it stays a table row.
- **Technology logos:** mostly names, not logos, in a "Built with" column; logos appear only on detail pages.
- **Motion:** almost none. A row expands smoothly when opened, and that is the only animation.
- **Mobile:** the table collapses into stacked statement entries separated by double rules.
- **Identity:** the "statement" double rule (═) used as the site's mark.

**Assessment.** Very credible with finance-minded readers and cheap to build. It doesn't answer "advanced, futuristic" or "visually memorable", it hides the systems thinking inside table cells, and its ruled look is close to the broadsheet default.

---

## 5. Direction B — Signal Path *(recommended)*

**Concept.** Your work is easiest to understand as **things flowing through systems**: a payment through idempotency checks, a state machine, a gateway router and verified webhooks; an event through Kafka, retries and a dead-letter queue. Direction B makes the **engineering drawing** the site's visual language. The hero traces one real request through one real system. Every project card shows its own small architecture drawing. Case studies open that drawing up into an interactive figure.

This solves the "no screenshots" problem. Backend-only and private projects get a preview that is accurate and specific to them, while confidential detail (IPs, hosts, code) stays out.

### 5.1 Palette and tokens
Colour is **semantic**: there are two signal colours, each with one job. Amber and blue are also a colour-vision-deficiency-safe pair.

| Token | Dark (default) | Light | Role | Contrast (dark / light) |
|---|---|---|---|---|
| `bg` | `#10171D` | `#F3F5F6` | Page: deep slate, deliberately blue rather than neutral black | — |
| `surface` | `#172028` | `#FFFFFF` | Cards, diagram canvas | — |
| `surface-raised` | `#1D2832` | `#EAEEF0` | Chips, logo tiles, popovers | — |
| `line` | `#2A3946` | `#D5DCE0` | Decorative hairlines | decorative |
| `line-strong` | `#5A6E7F` | `#748189` | Control borders, focus-adjacent edges | 3.4:1 / 3.7:1 |
| `text` | `#E4EAEE` | `#111A21` | Body and headings | 14.9:1 / 16.1:1 |
| `text-muted` | `#93A1AC` | `#55636E` | Secondary text | 6.8:1 / 5.7:1 |
| `signal-act` (amber) | `#F2B54E` | `#8A5800` | **You can act on it:** links, primary button, active filter, focus ring, the traced path | 9.9:1 / 5.5:1 |
| `signal-data` (blue) | `#7DB8F0` | `#1D5C9E` | **Data moving through a system:** diagram edges, concept tags | 8.6:1 / 6.2:1 |
| `state-ok` | `#6FD3A0` | `#1E7A4E` | Settled or passing state in diagrams only | 9.9:1 / 4.9:1 |
| `state-fault` | `#F07A6E` | `#B3362B` | Failure scenarios, errors only | 6.6:1 / 5.5:1 |

Contrast ratios were calculated against `bg`. Text tokens are AA or better; control borders are ≥3:1.

### 5.2 Typography
- **Archivo** (variable: weight + width axes) for everything except code.
  - Headlines use the **expanded width** (`wdth` 112–125): wide, engineered, a little architectural.
  - Body and UI use normal width.
  - One family keeps the page coherent; the width axis gives display type its character without a second font. Confirm the variable `wdth` axis and the `tnum` feature in the shipped font files at implementation.
- **IBM Plex Mono** only where the content *is* code: identifiers, file paths, hashes, endpoints, code excerpts. It is never used for labels, eyebrows or meta text.
- **Numbers** always use `font-variant-numeric: tabular-nums` so dates and counts align.

### 5.3 Hero
The hero is the one bold moment on the site. The headline is set large in expanded Archivo. Beside it is **Figure 1: one payment through the Payment Orchestration Engine**, drawn from the project's verified components.

```
┌────────────────────────────────────────────────────────────────────────────┐
│ ⊤ Ukashatu Abdullahi        Work   Experience   About   Contact  [Résumé] ◐│
├────────────────────────────────────────────────────────────────────────────┤
│                                                                            │
│  Backend systems                         ┌──────────────────────────────┐  │
│  where every                             │ ·  ·  ·  ·  ·  ·  ·  ·  ·  · │  │
│  transaction has                         │  [Merchant request]          │  │
│  to add up.                              │        │ Idempotency-Key      │  │
│                                          │  [Idempotency guard]          │  │
│  I'm Ukashatu Abdullahi, a full-stack    │        │ advisory lock        │  │
│  software engineer. I build ledgers,     │  [Transaction state machine]  │  │
│  payment engines and event-driven        │        │                      │  │
│  services, and the interfaces people     │  [Gateway router]──▶(Paystack)│  │
│  use to run them.                        │        ┊ webhook               │  │
│                                          │  [Signature check]──▶[Retry queue]│
│  [ See the work ]   Download résumé      │                               │  │
│                                          └──────────────────────────────┘  │
│                                          Figure 1. One payment through the  │
│                                          orchestration engine. Read the case│
│                                          study                              │
└────────────────────────────────────────────────────────────────────────────┘
```
- **Copy:** the headline states the theme in plain words, with no accented word.
  - The supporting line is built only from verified work.
  - "Download résumé" appears only once a résumé is supplied.
  - An availability line ("Open to backend and full-stack roles") appears only if you confirm it.
- **The figure:**
  - Nodes use the diagram language in §10.
  - On load, an amber pulse travels the path once (about 1.6 s, step by step) and then stops. Each node's label confirms as the pulse passes: "key reserved", "row locked", "routed by success rate", "signature verified".
  - With reduced motion the figure renders complete and static.
- **Honesty:** the figure depicts one project only. It never joins the ledger and the payment engine into a system that doesn't exist.

### 5.4 Navigation
- A sticky 64 px top bar on a solid `bg` (no glass blur). It gains a bottom hairline once you scroll.
  - **Left:** the **T-account mark** (a "T" whose two arms are equal length, the double-entry teaching device) plus the name.
  - **Centre/right:** Work, Experience, About, Contact.
  - **Far right:** the Résumé button and a theme toggle.
- The active page has a 2 px amber underline.
- **Mobile:** the mark and a Menu button. The menu opens a full-height sheet with large links; it traps focus, closes on Esc, and returns focus to the Menu button.

### 5.5 Project catalogue
- Category filter links with counts sit at the top, followed by **featured large cards** (2 columns), the **standard grid** (3 columns), and the **archive table** for smaller work (§8, §9).

### 5.6 Project card
- **Preview:** a miniature drawing of the project's own architecture. If the project has a real UI, its screenshot sits *inside* the drawing at the UI node, so every card shares one visual system (§9.3).

### 5.7 Technology presentation
- **Monochrome logo tiles** in one fixed size, each with its name beside it.
- Logos are ordered by layer (language → framework → data → messaging → infrastructure).
- Cards show at most 5, with a "+n" for the rest (§9.4).

### 5.8 Motion and interaction
- **The only motion that plays on its own** is the hero trace.
- **Everything else answers an action:**
  - A card's drawing traces its path on hover or focus.
  - The filtered grid cross-fades.
  - A card's drawing morphs into the case-study figure, using the View Transitions API as a progressive enhancement.
- There are no scroll-triggered fade-ins (§11).

### 5.9 Mobile
- Diagrams are drawn **vertical-first**, so they read top-to-bottom on a phone.
- The filter becomes a scrollable row of chips that sticks below the header.
- Cards go full-width.

### 5.10 Identity
- The T-account mark, amber-means-action, and blue lines carrying data. It looks like an engineer's drawing set: lucid, specific and calm.

### 5.11 How B differs from reference 4 and edmund.novyrix.com
Both use the "path through nodes" idea. Reference 4 uses generic boxes with invented metrics; Edmund's site uses decorative nodes with icons on a contour background.

B differs in four ways:
1. It draws **your actual systems**, with **verified mechanisms as labels** ("advisory lock", "signature verified").
2. It shows **no metrics**.
3. Its colour is **semantic**: amber means action, blue means data.
4. The drawing language carries through **every card preview and case study** rather than appearing once as hero decoration.

If a reader recognises the idea from elsewhere, the content is still unmistakably yours.

---

## 6. Direction C — Intaglio

**Concept.** The most visual corner of finance is **security printing**: banknotes, cheques and share certificates, with guilloché rosettes, engraved line-work, microtext and serial numbers. Direction C dresses the portfolio as a set of engraved instruments. Each project gets a unique **rosette generated from its data** (category, stack, a hash of its slug), like a seal of authenticity. That nods to the hash chains in your ledgers and audit logs.

### Palette and tokens
| Token | Hex | Role | Contrast on `bg` |
|---|---|---|---|
| `bg` | `#0E1F1B` | Note-green ground | — |
| `surface` | `#142A25` | Instrument panels | — |
| `engrave` | `#2C4A43` | Engraved line-work (decorative) | decorative |
| `text` | `#E8EEE6` | Body | 14.5:1 |
| `text-muted` | `#9FB3AA` | Secondary | 7.7:1 |
| `foil` | `#D4B06A` | Actions, active state | 8.3:1 |
| `seal` | `#86BFAE` | Rosettes, data | 8.2:1 |

### Typography
- **Bodoni Moda** (display; high contrast, engraved feel)
- **Instrument Sans** (body and UI)
- **IBM Plex Mono** (serial-number style identifiers only)

### Hero
```
┌──────────────────────────────────────────────────────────────┐
│        ⟡ guilloché border frame, fine engraved lines ⟡       │
│                                                              │
│                  Ukashatu Abdullahi                          │
│        Backend & financial systems engineer                  │
│                                                              │
│        (large rosette, slowly drawn once on load)            │
│                                                              │
│   [ View the work ]                  No. UA-2026 (serial)    │
└──────────────────────────────────────────────────────────────┘
```
- **Navigation:** centred, small; links engraved-underlined.
- **Project catalogue:** a "vault" of certificate-shaped cards, each with its rosette, a serial line (category + year) and stack.
- **Project card:** a certificate frame; the rosette is the preview; the stack is listed as an "issued with" line.
- **Technology logos:** engraved monochrome marks in a border strip.
- **Motion:** rosettes draw themselves on hover; foil shimmer on focus (disabled with reduced motion).
- **Mobile:** the frames simplify to a single rule; rosettes shrink to badges.
- **Identity:** memorable and unmistakably about money.

**Assessment.** It is the most distinctive of the three, but its ornament says "money" more than "systems". It risks reading as luxury, banking marketing or crypto, and it hides the architecture you most need to show. It also needs the most custom SVG and is the hardest to keep accessible and fast.

---

## 7. Recommendation

**Choose B, Signal Path, and borrow two pieces from A.**

1. **It shows what makes you hireable.** Your evidence is in mechanisms: locks, idempotency, state machines, retries, verified webhooks. B is the only direction whose main visual is those mechanisms.
2. **It fixes the preview problem honestly.** Backend-only, employment-only and confidential projects all get a meaningful preview without exposing code, screens, hosts or IPs.
3. **It meets the "advanced, futuristic, not neon" brief.** It's dark, precise and technical, but the colour is semantic and limited, with no glow, gradients, glass or terminal theming.
4. **It scales with your content.** The admin panel stores each diagram as data (nodes and edges), so new projects get a consistent preview without design work.

**Borrowed from A:**
- **Tabular figures and ruled rows** for the archive table and the experience page. Ruled rows suit dated, column-shaped content.
- **"Guarantees" phrasing:** each case study states what the system guarantees ("entries can't be edited", "a payment can't be charged twice").

---

## 8. Project catalogue: categories and behaviour

### 8.1 Categories
The six categories you specified are used as given. A project can belong to several.

| Filter label (sentence case) | URL value | Projects proposed (published, from the inventory) | Count |
|---|---|---|---|
| All projects | *(none)* | Everything published (the reconciliation engine stays hidden until released) | 12 + archive |
| Full-stack products | `full-stack` | Ledger + console · Payments + portals · Notifications + Zare frontend · Ratel subscriber platform · Landfall · Ratel inventory · Smart Travel Insights | 7 |
| Backend & distributed systems | `backend` | Ledger · Payments · Notifications · Ratel subscriber platform · Ratel finance · KYC/AML · PayScale · FraudDetection architecture · EduLink360 | 9 |
| Fintech & financial systems | `fintech` | Ledger · Payments · Ratel subscriber platform (charging, wallets) · Ratel finance · KYC/AML · PayScale · FraudDetection | 7 |
| AI & data applications | `ai-data` | Smart Travel Insights (sentiment service) · *Reconciliation engine, once released* | **1** (2 when recon is released) |
| Infrastructure & developer tools | `infrastructure` | PayScale (sharding, chaos scripts, observability) · Notifications (10-service observability stack) · Ratel subscriber platform (systemd, firewall, CI review gates) · *this portfolio itself, once built* | 3 |

- **Thin categories.** "AI & data" has one published project. A filter that leads to a single card makes the category look padded.
  - **Recommendation:** chips are data-driven, and a category's chip appears only when it has **at least 2 published projects**. Until the reconciliation engine is released, or a second AI/data project exists, "AI & data" stays hidden from the filter but remains in the data model.
  - This is a recommendation, not a rule; the admin panel will let you override it.
- **Projects that don't fit any category.** Food Discovery (mobile, mock data) and CryptoWeather Nexus (frontend-only) belong in the **archive table** with a "Mobile" or "Frontend" type label, not under "Full-stack products".

### 8.2 Behaviour
- **Filters are links, not client-side toggles.** `/work?category=fintech` is rendered on the server.
  - It works without JavaScript, can be shared, and the back button behaves correctly.
  - It is marked up as `<nav aria-label="Filter projects by category">` with `aria-current="page"` on the active link.
- **Counts** appear in each chip and in a result line: "Showing 7 fintech and financial systems projects".
  - After a filter change, focus moves to that line, which is also announced politely to screen readers.
- **Technology filtering** (`/work?tech=postgresql`) exists but is never shown as a pill wall. You reach it by activating a technology chip on a card, a case study or the About page.
  - A removable "Built with PostgreSQL ✕" token then appears beside the category chips.
- **Order:** featured projects first (tier, then the manual order set in the admin panel), then most recent. A single "Sort" menu offers Featured and Newest; that's enough.
- **Empty result** (possible only with a combined category and technology filter): "No fintech projects use Kafka yet." followed by a "Clear technology filter" link.
- **Layout per breakpoint:**
  - **Desktop:** the featured band (up to 2 large cards per row), then a 3-column grid, then the archive table.
  - **Tablet:** 2-column grid; featured cards span the full width.
  - **Mobile:** 1 column; the archive becomes stacked rows.

---

## 9. Component-level design plan

### 9.1 Foundations
| Item | Specification |
|---|---|
| **Grid** | 12 columns; max content width 1200 px (wide sections 1360 px); gutters 24 px (16 px under 768 px); page margins `clamp(16px, 5vw, 64px)` |
| **Breakpoints** | 480 · 768 · 1024 · 1280 · 1536 |
| **Spacing** | 4 px base: 4, 8, 12, 16, 24, 32, 48, 64, 96, 128. Sections are separated by 96 px (64 px on mobile). |
| **Radius** | Varies with hierarchy rather than one value everywhere: **2 px** concept tags · **6 px** buttons, chips, diagram nodes, logo tiles · **12 px** cards and figure frames · **0** table rows |
| **Elevation** | No drop shadows in dark mode; depth comes from surface steps plus a `line` border. In light mode, a single subtle shadow is reserved for popovers and the mobile menu sheet. |
| **Type scale** (Archivo, 16 px root) | `display-xl` clamp(2.75rem → 5rem)/1.02, wdth 125, wght 640, tracking −0.02em · `display` clamp(2rem → 3rem)/1.08, wdth 118, wght 620 · `h2` 1.75rem/1.15, wdth 112, wght 600 · `h3` 1.3125rem/1.25, wght 600 · `body-lg` 1.125rem/1.6 · `body` 1rem/1.6 · `small` 0.875rem/1.5 · `caption` 0.8125rem/1.45 · `code` (Plex Mono) 0.875rem/1.55 |
| **Measure** | Prose stays under 72 characters per line; card descriptions are 2 lines maximum (clamped, with the full text on the case study). |
| **Focus** | 2 px `signal-act` outline at 3 px offset on every interactive element; never removed. Whole-card links show the ring around the card. |
| **Icons** | One stroke icon set (e.g. Lucide) at 1.5 px stroke, 16/20 px, for UI only. Technology marks come from the logo system (§9.4), never from generic icons. |
| **Themes** | Dark by default, with a light theme switched by the toggle; the choice is saved and the initial theme is applied before first paint so there's no flash. |

### 9.2 Global components
| Component | Anatomy | States and behaviour | Accessibility |
|---|---|---|---|
| `SkipLink` | "Skip to content" | Hidden until focused | First focusable element |
| `SiteHeader` | Mark + name · nav · Résumé button · theme toggle | Hairline appears after scroll; active link has an amber underline | `<header>`, `<nav aria-label="Main">`, `aria-current="page"` |
| `MobileMenu` | Full-height sheet, large links, social links at the bottom | Opens with a 200 ms slide (instant with reduced motion) | Focus trap; Esc closes; focus returns to the Menu button; `aria-expanded` |
| `ThemeToggle` | Icon button | Sun/moon swap | `aria-pressed`, label "Dark theme" |
| `Button` | Primary (amber fill, dark text) · secondary (`line-strong` outline) · text link | Hover: lighten 6%; active: inset; disabled: 40% opacity and no pointer | Native `<button>`/`<a>`; label is the action ("Download résumé") |
| `SiteFooter` | Mark · nav repeat · GitHub, LinkedIn, email · "Last updated" date | — | `<footer>` |
| `PageHeader` | Breadcrumb (on deep pages) · title · one-line intro | — | One `<h1>` per page |

### 9.3 Catalogue components
**`ProjectCard`** (standard grid card)
```
┌────────────────────────────────────────────────────┐
│ [Fintech] [Backend] +1                Internship    │ ← CategoryChips · ProvenanceBadge
│ ┌────────────────────────────────────────────────┐ │
│ │ ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  ·  · │ │ ← ProjectPreview (drawing; 16:10)
│ │  [Client]──▶[Idempotency]──▶[State machine]    │ │
│ │                                 │              │ │
│ │          (Paystack)◀──[Gateway router]          │ │
│ └────────────────────────────────────────────────┘ │
│ Payment Orchestration Engine                       │ ← h3
│ Routes payments across eight gateway adapters with │ ← 2-line description
│ failover, idempotency and verified webhooks.       │
│                                                    │
│ Stack     ▣ TypeScript ▣ NestJS ▣ PostgreSQL       │ ← StackRail (max 5 + "+n")
│           ▣ TypeORM ▣ Docker                       │
│ Concepts  [idempotency] [row locking]              │ ← ConceptTags (max 4)
│           [webhook signatures] [failover]          │
│ ────────────────────────────────────────────────── │
│ Read case study                 Source · Live demo │ ← ProjectLinks
└────────────────────────────────────────────────────┘
```
| Part | Specification |
|---|---|
| **Category chips** | Primary category first; at most 2 visible, then "+n" (the full list is on the case study). Shape: 6 px radius, `surface-raised`, `text-muted`. |
| **Provenance badge** | One of *Personal · Internship · Employment · Team project*, as plain text with a small glyph, in `text-muted`. Employment cards also show a lock glyph and "Code private". This keeps the framing honest, as the audit requires. |
| **Preview** | The project's diagram (§10) rendered as inline SVG from data, on a dotted canvas. For projects with a real UI (ledger console, payments ops, Zare, Landfall, Smart Travel), a cropped screenshot sits **inside** the drawing at the UI node, 40% of the canvas width, with a 6 px radius and a `line` border. Images are lazy-loaded with explicit dimensions. |
| **Title and description** | `h3`, then `body` in `text-muted`, at most 2 lines. |
| **Stack rail** | Logo tiles in layer order, a small "Stack" label in `text-muted`, sentence case (§9.4). |
| **Concept tags** | 2 px radius, 1 px `signal-data` border at 40% alpha, `signal-data` text, lower-case. They are deliberately a different shape and colour from the technology tiles, so the two never blur together. |
| **Links** | The whole card links to the case study (stretched-link pattern). "Source" and "Live demo" are separate links layered above it. A link that doesn't exist is **omitted**, never greyed out. For employment work the slot reads "Code private". |
| **Hover and focus** | The border moves `line` → `line-strong`; the diagram's main path traces in amber once (≈700 ms); the title underlines. Under reduced motion only the colours change. |
| **Pressed** | 98% scale for 80 ms (skipped under reduced motion). |
| **Accessibility** | `<article>` with the title as the link text. The diagram gets `role="img"` and an `aria-label` summarising it ("Architecture: client, idempotency guard, state machine, gateway router, payment providers"). Tags are a list. |

**`FeaturedProjectCard`:** the same parts arranged horizontally across 2 columns. The preview takes 7 of 12 columns, and the text column adds one "guarantee" line ("A payment can't be charged twice.") above the stack. These cards are used for the 5 flagships.

**`CategoryFilter`:** a horizontal row of link chips with counts ("Fintech & financial systems 7").
- **Active chip:** amber text, a 1 px amber border and `aria-current="page"`.
- **Inactive chip:** `line-strong` border.
- **Mobile:** scrolls horizontally with edge fades, and sticks under the header.
- **Technology token:** an active technology filter appears as a removable token at the end of the row.

**`ResultSummary`:** "Showing 7 fintech and financial systems projects". It's the focus target after a filter change, with `aria-live="polite"`.

**`ArchiveTable`:**
- **Columns:** Year · Project · Type · Built with (logo tiles only, names on hover/focus and in an `sr-only` list) · Links.
- **Rows:** ruled; years use tabular figures.
- **Mobile:** each row becomes a stacked block.
- **Markup:** a real `<table>` with `<caption>`.

**`EmptyState`:** one sentence stating what is empty plus the action that fixes it (§8.2).

### 9.4 Technology and logo system
The aim is consistency: a recruiter should be able to scan the stack in a second, and no card should look like a sticker sheet.

- **Registry:** every technology has one record (`slug`, `name`, `layer`, `icon`).
  - **Layers:** language → framework → data → messaging → infrastructure → tool.
  - Cards sort by layer, then by importance to that project.
- **Marks:** [Simple Icons](https://simpleicons.org) SVGs (CC0; brand guidelines still apply). They render **monochrome** in `currentColor` at 16 px, centred in a 24 px `surface-raised` tile with a 6 px radius and `line` border, with the name beside it in `small`.
  - **No brand colours** anywhere, which keeps the page calm and consistent.
- **Fallback:** a technology without a mark (e.g. BullMQ, ClamAV) gets a 2-letter monogram in the same tile, so it is never missing or mismatched.
- **Limits:**
  - **Cards:** at most 5 tiles plus "+n" (which opens the full list on the case study, never a hover popover).
  - **Archive rows:** at most 4 tiles.
  - **Case studies:** the complete stack in a table grouped by layer, with a "Used for" column ("PostgreSQL: ledger storage, advisory locks, immutability triggers").
- **Interaction:** activating any technology tile goes to `/work?tech=<slug>`.

### 9.5 Case-study page
```
Work / Fintech & financial systems
┌───────────────────────────────────────────────────────────────────────┐
│ Payment Orchestration Engine                                          │ display
│ Routes payments across eight gateway adapters with failover,          │
│ idempotency and verified webhooks.                                    │
│ [Fintech] [Backend] [Full-stack]       Built during my internship (TBD wording) │
│ [ Source ]  [ Live demo ]                                             │
├───────────────────────────────────────────────────────────────────────┤
│ SpecSheet: Role · Timeline (TBD) · Type · Tests · Deployment · Status │
├─────────────┬─────────────────────────────────────────────────────────┤
│ On this page│  Figure 2. Architecture (interactive)                    │
│ Context     │  ┌───────────────────────────────────────────────────┐  │
│ My role     │  │ nodes are buttons; selecting one highlights the   │  │
│ Architecture│  │ related "hard problem" below                      │  │
│ Life of a   │  └───────────────────────────────────────────────────┘  │
│  payment    │  Read the architecture as text ▾                         │
│ Hard        │                                                          │
│  problems   │  Life of a payment  (1 → 6: a real sequence, so numbered)│
│ Testing     │  Hard problems: problem → mechanism → evidence (+ code)  │
│ Trade-offs  │  Testing & reliability table                            │
│ Stack       │  Trade-offs and what I'd do next                        │
│ Decisions   │  Stack table (grouped by layer)                         │
│             │  Decisions (ADR links)                                  │
├─────────────┴─────────────────────────────────────────────────────────┤
│ ← Previous project                                  Next project →    │
└───────────────────────────────────────────────────────────────────────┘
```
| Component | Specification |
|---|---|
| `CaseStudyHeader` | Breadcrumb, title, one-liner, all category chips, the provenance line and the links. **Employment variant:** no links; a `PrivateCodeNotice` instead (see below). |
| `SpecSheet` | Definition list in 2–3 columns. Only verified facts; anything unknown is left out rather than marked "TBD" on the live site. |
| `ArchitectureFigure` | Large diagram (§10) with a numbered caption. Nodes are focusable buttons; selecting one highlights its edges in amber and scrolls/links to the matching `ProblemBlock`. Below it, a "Read the architecture as text" disclosure lists every component and connection. On mobile it uses the vertical layout. |
| `SequenceSteps` | For genuinely ordered flows ("Life of a payment", "Life of an event"). Numbered steps, each with one sentence, plus the mechanism as a concept tag. |
| `ProblemBlock` | **Problem** (one sentence, plain language) → **Mechanism** (what was built) → **Evidence** (a link to the file on GitHub with the path in mono; an optional ≤15-line `CodeExcerpt`). Employment projects show no evidence links or code. |
| `CodeExcerpt` | Plex Mono on `surface`, with line numbers, a file path caption, a copy button ("Copy" → "Copied"), and a restrained syntax theme built only from the existing tokens. Excerpts come only from public repos. |
| `TestingTable` | Test type · files · what it covers (e.g. "Failure scenarios · 17 · concurrent races, webhook replay"). Counts come from the inventory; no pass rates or coverage numbers unless measured. |
| `TradeoffList` | Honest limitations, e.g. "The circuit breaker is in memory, so each instance trips independently" or "Four of eight gateway adapters are simulated". This reads as seniority, not weakness. |
| `StackTable` | Grouped by layer, with logo tile, name and "Used for". |
| `DecisionList` | ADR titles linking to the repo (public projects only). |
| `TableOfContents` | Sticky in the left column at ≥1200 px; highlights the current section; becomes an "On this page" disclosure under 1200 px. |
| `PrevNext` | Previous and next project within the active category. |
| `PrivateCodeNotice` | "This was built for my employer. The code is private, so this page describes the architecture without code or screenshots." |

### 9.6 Other pages
**Home** (top to bottom):
1. **Hero** with Figure 1.
2. **Selected work:** the 5 flagships as `FeaturedProjectCard`s. One full-width card leads, then 2 × 2.
3. **What I build:** `CategoryIndex`. This is your reference 6 made lighter: one row per category with its one-line description, project count and a mini glyph from its most representative diagram. Each row links to the filtered catalogue.
4. **Experience:** `ExperienceRow` × 4, in compact form.
5. **Contact band:** one sentence, email (with a copy button), LinkedIn, GitHub.

**Work** (`/work`): `PageHeader` → `CategoryFilter` → `ResultSummary` → featured band → grid → `ArchiveTable`.

**Experience** (`/experience`): ruled, statement-style rows (borrowed from A).
```
┌──────────────┬───────────────────────────────────────────────────────┐
│ 2026 – TBD   │ Ratel Plus · Title TBD                    Employment  │
│              │ Main author of the telecom subscriber platform; sole  │
│              │ author of the company's financial system of record.   │
│              │                                                       │
│              │ Projects: Subscriber platform · Financial system ·    │
│              │ Inventory                                             │
├──────────────┼───────────────────────────────────────────────────────┤
│ 2026         │ Zetheta Algorithms · Backend Engineering Intern (TBD) │
│ …            │ …                                                     │
└──────────────┴───────────────────────────────────────────────────────┘
```
- Dates use tabular figures, and this is a real chronology.
- Each row's project names link to their case studies.
- **Mobile:** the date sits above the organisation.

**About** (`/about`):
- **Bio:** from the content plan.
- **"How I work":** three principles, each with one sentence of evidence and a link.
  - *Correctness is enforced where data lives:* triggers and locks, not just application checks.
  - *Failure is designed for:* failure-scenario tests, dead-letter queues, circuit breakers.
  - *Decisions are written down:* architecture decision records in seven projects.
- **Skills:** grouped by layer. Each skill shows the number of projects that use it and links to `/work?tech=…`. This is where the technology filter lives.
- **Education and certificates:** TBD.

**Contact** (`/contact`):
- Email with a copy button ("Copy email" → "Copied"), LinkedIn, GitHub and the résumé.
- No contact form at launch. A form needs spam protection and storage, so it can come later through the admin backend.

**404:** "This page doesn't exist. Go to the work" plus a small disconnected-node drawing. It's the only decorative illustration on the site, so keep it.

**Admin** (`/admin`): see the content plan §8 for authentication and data. Visually it uses the same tokens in a denser layout: tables, forms, status badges (Draft · Published · Gated), a live card preview beside the editor, and a diagram editor for nodes and edges. It is utilitarian by design and has no marketing styling.

---

## 10. Diagram language (the signature system)

One drawing language serves the hero, every card preview and every case study.

| Element | Drawing | Meaning |
|---|---|---|
| Service / module | Rectangle, 6 px radius, 1 px `line-strong`, `surface-raised` fill | Code you wrote |
| Data store | Rectangle with a double top rule | PostgreSQL, Redis, MongoDB |
| Queue / topic | Rectangle with segmented bottom edge | Kafka topic, RabbitMQ queue, DB-backed job table |
| External provider | Dashed border, no fill | Paystack, Twilio, a KYC vendor |
| User interface | Rectangle with a top bar; may hold a screenshot | Console, portal, desk app |
| Synchronous call | Solid 1.5 px `signal-data` line with arrowhead | Request / response |
| Asynchronous event | Dashed 1.5 px `signal-data` line | Event, webhook, message |
| Traced path | `signal-act` amber line drawn over the path | Hover, focus or hero trace |
| Failure branch | `state-fault` dashed line to a DLQ or retry node | Shown only in case studies |
| Labels | Archivo `caption` in sentence case; identifiers in Plex Mono | e.g. "advisory lock", `Idempotency-Key` |
| Canvas | `surface` with a faint dot grid at node anchor spacing | The grid appears **only** inside figures, so it means "this is a drawing" |

**Rules:**
- **Diagrams are data.** Each is stored as nodes, edges and two layouts (horizontal for desktop, vertical for mobile), and rendered to inline SVG on the server. There is no diagram library on the client.
- **Size limits:** a card preview shows the **main path only** (4–7 nodes). The case-study figure shows the full system (up to about 16 nodes).
- **Confidentiality:** employment diagrams use component names only. No hostnames, IPs, domains, vendor account details or customer data.
- **Accuracy:** every node and label must trace back to an inventory entry. A diagram that joins two separate projects is not allowed.

---

## 11. Motion and interaction principles

| Moment | Trigger | Motion | Duration / easing | Reduced motion |
|---|---|---|---|---|
| Hero trace | Page load, once | Amber pulse travels Figure 1's path; node captions confirm in turn | ~1.6 s total, `cubic-bezier(0.2, 0, 0, 1)` | Static, complete figure |
| Card trace | Hover or keyboard focus | Main path drawn in amber once | ~700 ms | Colour change only |
| Filter change | Activating a category | Old grid fades out, new grid fades in (View Transitions where supported; plain navigation otherwise) | 180 ms | Instant |
| Card → case study | Opening a case study | Card drawing morphs into the case-study figure (View Transitions, progressive enhancement) | 260 ms | Instant |
| Architecture node select | Click or Enter on a node | Connected edges highlight; related problem block gains a brief outline | 120 ms | Highlight without transition |
| UI state changes | Hover, press, open/close | Colour, outline and height transitions | 120–200 ms | ≤ 1 ms |

**What is never used:** scroll-triggered fade-ins, parallax, typewriter or terminal animations, cursor followers, looping background animation, autoplaying carousels. Motion only ever shows that something changed.

---

## 12. Accessibility and performance targets

- **WCAG 2.2 AA.** All text tokens were checked (§5.1); control boundaries are ≥3:1; focus is always visible; nothing relies on colour alone (traced paths also thicken, and category chips carry text).
- **Keyboard:** the whole site, including diagram nodes, works with Tab/Shift-Tab/Enter/Space/Esc in a logical order. Hover never reveals information that focus doesn't also reveal.
- **Screen readers:**
  - Landmarks and a single `h1` per page.
  - Every diagram has a summary label plus the "Read as text" alternative.
  - Filter results are announced.
  - Logos have their names as visible text.
- **Responsive:** designed from 320 px up. Tap targets are ≥44 px on touch; there is no horizontal scroll except the deliberate filter row.
- **Performance budget:**
  - Pages are server-rendered.
  - JavaScript is limited to the theme toggle, mobile menu, copy buttons, interactive figure and TOC highlighting; target under ~60 KB gzipped of client JS beyond the framework runtime.
  - Two font families as variable WOFF2 files, subset, with `font-display: swap`.
  - Screenshots in AVIF/WebP with explicit dimensions.
  - Targets: Lighthouse 95+ on all four scores; LCP under 2.0 s on a mid-range phone.
- **No-JS fallback:** filters, navigation and all content work without JavaScript.

---

## 13. Assets and content the design depends on

| Need | Source | Status |
|---|---|---|
| Diagram data for 9 featured projects | Inventory evidence (components, connections, mechanisms) | Can be drafted from the audit; review needed |
| Screenshots of the ledger console, payments ops, Zare frontend | Live frontends (all returned HTTP 200 on 2026-12-02) | Capture at implementation; the payments ops app needs a demo login |
| Screenshots of Landfall, Smart Travel | Run locally | After the Landfall co-author credits are in place |
| Ratel visuals | **None** (describe only) | Diagrams only, no screens |
| Résumé PDF, headshot (optional) | You | TBD |
| Titles, dates, availability | You | TBD (see content plan §1) |
| Technology marks | Simple Icons (CC0) + monogram fallback | Available |
| Fonts | Archivo, IBM Plex Mono (both SIL Open Font License) | Available |

---

## 14. Decisions for you

1. **Direction:** approve B (Signal Path), or pick A or C.
2. **Default theme:** dark by default with a light toggle (recommended), or follow the device's setting.
3. **"AI & data" chip:** hide it until it has 2 published projects (recommended), or always show it.
4. **Headshot:** include one on About (it humanises a very technical site), or leave it out.
5. **Availability line in the hero:** only if you confirm you're open to roles, and which ones.

Once approved, the next step is an implementation plan: the stack per content plan §8, the token file, the diagram renderer, then pages in this order: catalogue → case study → home → experience/about → admin.
