# Alumni Party Design

**Goal:** Re-theme the existing event landing page so it announces the 青森歯科医療専門学校歯科衛生士科同窓会の同窓会総会記念パーティー, shows the correct event date, and embeds the attendance form without changing the overall layout.

**Status:** Approved for planning on 2026-03-23

## Context

The current app is a single-page React/Vite event poster built from a shared content object and a fixed three-column layout. The user requested a narrow change:

- Replace event copy so the page targets the alumni general meeting commemorative party
- Set the event date to 2026年11月14日（土）
- Add the provided Notion attendance form as an embedded iframe
- Keep the existing layout and visual structure rather than redesigning the page

## Design Goals

- Preserve the existing poster layout and component structure
- Limit code changes to content data plus the panel currently reserved for QR access
- Keep the page readable on desktop and mobile after embedding the form
- Update tests so they verify the new alumni-specific content and iframe rendering

## Non-Goals

- Redesigning the visual language
- Reworking the three-column information architecture
- Adding new navigation, backend behavior, or form handling
- Generalizing the page into a multi-event CMS

## Information Architecture

The page continues to use the same sections:

1. `TopBar`
2. `HeroPanel`
3. `IntroPanel`
4. `SeasonMessagePanel`
5. `AccessPanel`
6. `QrPanel` repurposed as the attendance form panel
7. `FloatingLeaves`

## Content Strategy

- Update `eventPageContent` so the branding, title, date, supporting copy, and venue details reflect the alumni event.
- Keep the current data-driven approach instead of hard-coding strings inside components.
- Replace the QR-focused `links` data with attendance form data that supplies:
  - panel label
  - iframe source URL
  - iframe title

## Component Strategy

- Keep `App.tsx` composition unchanged.
- Update `QrPanel` so it renders a labeled embedded iframe instead of an image link.
- Adjust CSS only where necessary so the embedded form fits the existing right-column panel on desktop and mobile.

## Testing Strategy

- Update `App.test.tsx` to assert the new alumni-specific headings and attendance panel label.
- Update `panelLinks.test.tsx` so it no longer expects a QR link and instead verifies the map link, social link, and embedded attendance iframe.
- Update `eventPageContent.test.ts` so the `links` section matches the new attendance iframe schema.
- Run `npm run test` and `npm run build` after implementation.
