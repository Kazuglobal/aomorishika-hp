# Alumni Party Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Update the existing landing page so it announces the alumni commemorative party, shows the November 14, 2026 date, and embeds the attendance form in the existing right-column panel.

**Architecture:** Keep the current page layout and component composition intact. Change the data source for event copy, repurpose `QrPanel` into an attendance iframe panel, and update tests to match the new content contract.

**Tech Stack:** Vite, React, TypeScript, CSS, Vitest

---

### Task 1: Update the page content contract

**Files:**
- Modify: `src/data/eventPageContent.ts`
- Test: `src/data/eventPageContent.test.ts`

**Step 1: Write the failing test**

```ts
expect(eventPageContent.links).toMatchObject({
  label: expect.any(String),
  embedUrl: expect.any(String),
  iframeTitle: expect.any(String),
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/data/eventPageContent.test.ts`
Expected: FAIL because the old QR keys are still present

**Step 3: Write minimal implementation**

```ts
links: {
  label: "出欠フォーム",
  embedUrl: "https://keen-whale-2c2.notion.site/ebd//32b904b13bcf4ddcb8753262b2e7fadc",
  iframeTitle: "青森歯科医療専門学校歯科衛生士科同窓会 出欠フォーム",
}
```

**Step 4: Run test to verify it passes**

Run: `npm run test -- src/data/eventPageContent.test.ts`
Expected: PASS

### Task 2: Replace the QR panel with an embedded attendance panel

**Files:**
- Modify: `src/components/QrPanel.tsx`
- Modify: `src/styles/app.css`
- Test: `src/components/panelLinks.test.tsx`

**Step 1: Write the failing test**

```tsx
expect(screen.getByTitle(/出欠フォーム/)).toHaveAttribute(
  "src",
  eventPageContent.links.embedUrl,
);
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/components/panelLinks.test.tsx`
Expected: FAIL because the panel still renders a QR link image

**Step 3: Write minimal implementation**

```tsx
<section className="qrPanel">
  <p className="qrLabel">{links.label}</p>
  <iframe className="attendanceFrame" src={links.embedUrl} title={links.iframeTitle} />
</section>
```

**Step 4: Run test to verify it passes**

Run: `npm run test -- src/components/panelLinks.test.tsx`
Expected: PASS

### Task 3: Update page-level content assertions

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/data/eventPageContent.ts`

**Step 1: Write the failing test**

```tsx
expect(
  screen.getByRole("heading", {
    level: 2,
    name: /同窓会総会記念パーティー/,
  }),
).toBeInTheDocument();
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because the old flower market copy is still rendered

**Step 3: Write minimal implementation**

```ts
event: {
  title: "同窓会総会記念パーティー",
  dateYear: "2026",
  date: "11.14",
  weekday: "土",
}
```

**Step 4: Run test to verify it passes**

Run: `npm run test -- src/App.test.tsx`
Expected: PASS

### Task 4: Verify the full app

**Files:**
- Modify: `src/App.test.tsx`
- Modify: `src/components/panelLinks.test.tsx`
- Modify: `src/data/eventPageContent.test.ts`

**Step 1: Run the full test suite**

Run: `npm run test`
Expected: PASS

**Step 2: Run the production build**

Run: `npm run build`
Expected: PASS

**Step 3: Review for layout regressions**

Run: `npm run preview`
Expected: page renders with the updated alumni copy and embedded attendance form
