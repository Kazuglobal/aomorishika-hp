# Autumn Portfolio Recreation Design

**Goal:** Recreate the visual language, layout balance, and seasonal atmosphere of `https://nokisaki-hanaya.jp/autumn2023` while keeping all content assets replaceable.

**Status:** Approved for planning on 2026-03-23

## Context

The target page is a single-screen seasonal landing page with these characteristics:

- Desktop baseline is effectively a `1280x720` poster-style composition.
- Desktop layout uses three columns with the center column carrying the strongest visual weight.
- Mobile layout collapses to a vertically stacked flow centered on the main event block.
- The atmosphere is driven by a warm cream paper background, brown typography, and layered autumn leaf decorations.
- The source page is static in feel. Motion is either absent or minimal enough that it does not define the experience.

The user requested:

- Faithful recreation of layout, color palette, and overall mood
- Replaceable assets instead of copying the original photos, logos, QR, and map content verbatim

## Design Goals

- Match the first-impression silhouette of the reference page on desktop and mobile.
- Keep the page maintainable as a reusable event-style portfolio/landing page.
- Allow future swaps of copy, logos, hero artwork, map target, QR destination, and social links without rewriting layout code.
- Preserve readability and accessibility even if the source page's exact implementation is less strict.

## Non-Goals

- Rebuilding the original STUDIO/Nuxt publishing stack
- Copying the original assets byte-for-byte
- Building a generalized CMS for multiple event themes
- Adding heavy animation, advanced scroll behavior, or bespoke backend features

## Information Architecture

The recreated page should be organized into these visual/semantic sections:

1. `TopBar`
   - Small English site name aligned at the top-left
2. `HeroPanel`
   - Brand area, seasonal catchphrase, main event title, date, time, venue
3. `IntroPanel`
   - Supporting description and social CTA
4. `SeasonMessagePanel`
   - Large seasonal heading and short supporting body copy
5. `AccessPanel`
   - Embedded map plus venue/access metadata
6. `QrPanel`
   - Mobile access CTA with QR image
7. `FloatingLeaves`
   - Decorative layer spanning the full composition

## Layout Strategy

### Desktop

- Use a three-column layout within a fixed or max-width poster composition.
- Keep the center column widest and most visually dominant.
- Treat left and right columns as supporting rails.
- Use subtle panel divisions rather than hard card borders.
- Keep the top decorative leaf band dense enough to frame the composition.

Recommended approximate ratios:

- Left: `34%`
- Center: `32%`
- Right: `34%`

Exact ratios can be tuned visually during implementation if the overall silhouette remains aligned with the reference.

### Mobile

- Collapse to a single-column flow.
- Show the hero block first.
- Keep access and QR lower in the page to preserve the poster-like narrative.
- Reduce decorative clutter where it harms readability, but keep enough leaves to maintain the seasonal frame.

## Visual System

### Color

- Background: warm light cream
- Primary text: dark warm brown
- Accent: muted golden brown for date emphasis and subtle badges
- Decorative leaves: orange, amber, rust, and soft brown

The palette should feel printed and warm rather than glossy or digitally saturated.

### Typography

- Heading style should feel sturdy and slightly hand-crafted or poster-like.
- Supporting type should remain highly legible.
- Use a close visual substitute when exact source fonts are unavailable or impractical.
- Maintain generous line-height in body copy, especially on mobile.

### Surfaces

- Panels should feel like lightly separated paper zones rather than modern UI cards.
- Borders, if used, should be thin and brown.
- Corners may be slightly rounded where the reference suggests framed boxes such as the map panel.

## Component and Data Model

The implementation should separate structure from content with a single page-content object, such as `eventPageContent`.

Suggested data shape:

- `brand`
  - `topLabel`
  - `japaneseName`
  - `englishName`
  - `subheading`
- `event`
  - `eyebrow`
  - `title`
  - `dateYear`
  - `date`
  - `weekday`
  - `time`
  - `venue`
- `intro`
  - `body`
  - `socialLabel`
  - `socialUrl`
- `message`
  - `heading`
  - `body`
- `access`
  - `mapEmbedUrl`
  - `venueLabel`
  - `address`
  - `phone`
  - `parking`
- `links`
  - `qrLabel`
  - `qrUrl`
  - `qrImage`
- `assets`
  - `logo`
  - `heroIllustration`
  - `leafImages[]`

This keeps the visual shell reusable while allowing content swaps without touching layout code.

## Decorative System

- Implement leaves as an independent decorative layer.
- Position them with absolute coordinates relative to the poster wrapper.
- Use multiple sizes and rotations to avoid a repeated sticker effect.
- Keep the decoration deterministic rather than randomly generated so the page remains consistent across renders.
- Decorative assets must not interfere with primary reading order or keyboard access.

## Motion

- Default to almost static presentation.
- If any motion is used, restrict it to subtle fade-in or tiny vertical drift on initial load.
- Do not introduce parallax, long transitions, or scroll-trigger choreography.

## Accessibility and UX

- Preserve semantic reading order despite absolute-position decorations.
- Ensure map and QR areas have accessible labels or alt text.
- Improve color contrast if needed while preserving the same tone.
- Make all external links explicit and keyboard reachable.
- Avoid locking critical text into images.

## Responsive Acceptance Criteria

- Desktop view reads immediately as the same family of composition as the reference.
- Mobile view prioritizes hero information on the first screen and preserves the seasonal atmosphere.
- Replacing copy or imagery with similarly sized alternatives does not break layout.
- Long address and body text still wrap cleanly.

## Verification Plan

Implementation should be validated with:

- Visual comparison against the captured desktop reference screenshot
- Visual comparison against the captured mobile reference screenshot
- Manual checks for text wrapping after content substitution
- Keyboard navigation over social, map, and QR-linked elements

## Risks and Mitigations

- Font mismatch may shift line breaks.
  - Mitigation: choose a close substitute and fine-tune font size, line-height, and letter-spacing.
- Decorative assets may overwhelm mobile.
  - Mitigation: define device-specific leaf positions and selectively hide low-value leaves.
- Replaceable content may exceed available space.
  - Mitigation: define max widths and text-wrapping rules early instead of matching the exact original lengths only.

## Implementation Direction

Proceed with a reusable single-page implementation that prioritizes:

- exacting visual proportions
- replaceable content and assets
- simple maintainable structure
- minimal dependencies beyond what is necessary to render and verify the page
