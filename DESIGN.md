---
name: NCAS Career Portfolio
description: Warm editorial presentation of Aaron Cao's aerospace data career preparation.
colors:
  ink: "#000000"
  paper: "#fdfcfc"
  taupe: "#f5f3f1"
  stone: "#ebe8e4"
  image-frame: "#e9e8e6"
  image-outline: "#d7d5d2"
  graphite: "#44403b"
  warm-gray: "#6f665b"
  action-hover: "#39352f"
  white: "#ffffff"
typography:
  display:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(42px, 4.5vw, 64px)"
    fontWeight: 300
    lineHeight: 1.08
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(32px, 3.2vw, 44px)"
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "28px"
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: "-0.03em"
  body:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    fontWeight: 500
rounded:
  sheet: "3px"
  symbol: "16px"
  panel: "20px"
  hero-panel: "24px"
  pill: "9999px"
spacing:
  gutter: "clamp(24px, 4.45vw, 64px)"
  section-top: "94px"
  section-bottom: "88px"
  section-tablet: "74px"
  section-mobile: "58px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    typography: "{typography.label}"
    rounded: "{rounded.pill}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.action-hover}"
  button-small:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    rounded: "{rounded.pill}"
    padding: "10px 17px"
  image-frame:
    backgroundColor: "{colors.image-frame}"
    borderColor: "{colors.image-outline}"
    rounded: "18px"
    padding: "clamp(8px, 1.25vw, 16px)"
  resume-sheet:
    backgroundColor: "{colors.white}"
    rounded: "{rounded.sheet}"
    padding: "36px 40px"
---

# Design System: NCAS Career Portfolio

## Overview

**Creative North Star: "Warm cream editorial"**

The portfolio uses eggshell paper, light Inter headings, and generous whitespace. A portrait, two project screenshots, and a campus photo sit inside rounded gray frames. Black pill actions and fine dividers preserve the editorial style.

This describes the React, TypeScript, Vite, and plain CSS implementation in `src/App.tsx` and `src/styles.css`. Editable facts live in `src/content/portfolio.ts`; Aaron's factual review remains pending. `AGENTS.md`, the NCAS guide, and `PRODUCT.md` retain authority over content and submission requirements. No public deployment is implied.

**Key Characteristics:**

- Light headings and warm neutral reading surfaces.
- Open evidence rows with explicit career connections.
- Supplied photography and screenshots shown at their original proportions.
- Visible draft status and shared website/PDF content.

## Colors

The palette uses monochrome controls and warm neutral surfaces. The frontmatter records reusable colors and CSS defines the rendered values.

### Primary

- **Ink:** headings, filled actions, keyboard outlines, and active navigation.
- **Action hover:** softens the filled button during hover.

### Neutral

- **Paper:** page, sticky header, and mobile navigation canvas.
- **Taupe:** pathway panel.
- **Image frame and outline:** light gray background and border around each portfolio image.
- **Stone:** quiet section and row dividers.
- **Graphite:** body copy.
- **Warm gray:** secondary hero heading and restrained annotations.
- **White:** resume sheet and reversed button labels.

**The Evidence Rule.** Label conceptual graphics as conceptual; never present them as measured project results or supplied satellite imagery.

## Typography

Self-hosted Inter serves every role, with UI sans-serif/system fallbacks. There is no shipped Waldenburg, Geist Mono, or distinct metadata font. Light display text contrasts with regular prose and medium labels.

- **Display:** frontmatter scale; a muted second phrase creates hierarchy. At widths through 1100px it is 52px; through 760px it uses `clamp(42px, 7.8vw, 56px)` with 1.1 line height.
- **Headline:** section heading scale from frontmatter. Project titles are 28px/1.2, 25px on tablet, and 26px on mobile.
- **Reading:** hero 16px/1.7 and summary 17px/1.9; mobile 15px for both. Project prose is 14px/1.85, reducing to 13px on mobile, and spans at most 70ch.
- **Compact evidence:** skill names 15px; skill prose and pathway table 13px, reducing to 12px and 11px respectively on mobile. References have 14px titles and 11px URLs/organization labels.
- **Metadata:** typically 10-12px; tablet diagram notes reach 9px. Superscript citations are 10px. These are the actual compact values, not a universal minimum for new prose.
- **Resume:** 11px/1.5 screen body, 10px on mobile; name 27px (25px mobile), uppercase group labels 10px, and date/note metadata 9px. The dedicated resume view uses 12px body on desktop.

Do not force text into a fixed-height reading panel. Preserve normal browser zoom and natural wrapping.

## Layout

The centered container is at most 1408px, including fluid gutters from frontmatter. The summary heading and text are centered across the full content width. Desktop hero columns use a 1.13:1 ratio and 7% gap. Resume and references use 1:1.65 columns with 9% gaps, and project rows use 1:1.17 with 6% gaps. Skills have three evidence columns. Sections use the documented top/bottom spacing and stone separators.

At 1100px, gaps and panel padding tighten and the header print action disappears. At 760px, the menu becomes expandable, reading sections and projects become single-column, project art loses sticky positioning, and the pathway diagram/timeline become vertical. The pathway table retains three columns with wrapping. Hero actions wrap naturally at narrow widths, including 360px. Mobile gutters remain at least 24px.

Page order is introduction, summary, skills, projects, resume, pathway, references, footer. All evidence remains in ordinary page flow.

**Print:** A4 with 14mm margins, white paper, compact spacing, and 10pt base text. The main heading is 31pt, section headings 23pt, project prose 9pt, and compact evidence mostly 8pt. Images, captions, career connections, visible URLs, and draft disclosures remain visible. The résumé uses 8.5pt body text and occupies its own page. Project text may flow across pages, while images, table rows, the timeline, and individual references stay intact. The current portfolio export runs seven pages, and the supplied résumé PDF runs one page.

## Elevation & Depth

Dividers and neutral surfaces establish grouping. Buttons shift upward 1px on hover with 0.2s transitions. Reduced-motion preference disables animation, transitions, and smooth scrolling.

## Shapes

Pill actions and the program badge soften the editorial structure. Image frames use 18px corners and images use 10px corners. Fine 1px row rules separate content, and keyboard focus uses a 2px ink outline with a 5px offset.

## Components

- **Actions:** filled pill, 48px minimum height; compact header variant 44px. Secondary actions are underlined text links with arrows and 44px minimum height. Hover darkens/lifts the filled action and nudges text-link arrows. No form fields are implemented.
- **Navigation:** sticky paper header, lowercase text wordmark, 13px section links, active location underline, and darker hover. Mobile uses a labeled Menu/Close button with `aria-expanded`, two-column links, close on selection, and Escape returning focus to the toggle. Anchor offsets account for the header. A keyboard skip link targets the main content.
- **Program badge:** small outlined pill, text label, and muted decorative status dot; it is not an interactive filter.
- **Evidence rows:** skills pair competence, supplied evidence, and career relevance. Project stories pair supplied images with applied skills and career relevance. Desktop project images stick below the header.
- **Portfolio images:** the portrait, screenshots, and campus photo scale with their original aspect ratios and have descriptive alt text. Printed images use the same gray frames with reduced padding.
- **Resume:** shared HTML component in the portfolio and `?view=resume`, plus a generated draft PDF download. Pending contact information and internship outcomes remain explicitly disclosed; no fabricated contact block fills the space.
- **Document controls:** the header's Save portfolio button and the footer's Print / save PDF button invoke browser printing. The footer control remains available at every screen width and hides in print. The dedicated resume view has its own print action.
- **Citations:** numbered superscript links lead to the reference list. Reference titles and visible URLs link to sources; the return control focuses and scrolls to the first citation for that reference. Focus is visible. Return controls hide in print, while substantive reference information remains.
- **Draft states:** hero footer, resume, and final footer disclose draft content/review status. The footer states that this is a personal portfolio without NASA endorsement. Keep those states until factual approval.

## Do's and Don'ts

### Do:

- Do preserve warm paper, light headings, and open evidence rows.
- Do keep career connections, citations, and draft disclosures visible.
- Do retain all substantive website content in the portfolio PDF.
- Do use supplied facts and label conceptual graphics explicitly.

### Don't:

- Don't add NASA meatball or worm logos or imply NASA endorsement.
- Don't replace evidence with decorative space imagery or fabricated metrics.
- Don't hide required content behind tabs, carousels, or collapsed panels.
- Don't introduce commercial calls to action into the portfolio.
