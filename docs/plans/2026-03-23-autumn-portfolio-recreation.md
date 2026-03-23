# Autumn Portfolio Recreation Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Build a replaceable single-page portfolio/landing page that faithfully recreates the reference page's layout, palette, and seasonal mood.

**Architecture:** Use a small React + TypeScript + Vite app with a single routed page and a data-driven content object. Keep the visual shell componentized into layout panels plus a dedicated decorative leaf layer so content can change without affecting structure.

**Tech Stack:** Vite, React, TypeScript, CSS, Vitest, Playwright CLI

---

### Task 1: Scaffold the front-end workspace

**Files:**
- Create: `package.json`
- Create: `tsconfig.json`
- Create: `tsconfig.node.json`
- Create: `vite.config.ts`
- Create: `index.html`
- Create: `src/main.tsx`
- Create: `src/App.tsx`
- Create: `src/vite-env.d.ts`

**Step 1: Create the project manifest**

```json
{
  "name": "aomorishika-hp",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "tsc -b && vite build",
    "preview": "vite preview",
    "test": "vitest run"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "@types/react": "^19.0.0",
    "@types/react-dom": "^19.0.0",
    "@vitejs/plugin-react": "^5.0.0",
    "typescript": "^5.8.0",
    "vite": "^7.0.0",
    "vitest": "^3.0.0"
  }
}
```

**Step 2: Create TypeScript and Vite config**

```ts
// vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
```

**Step 3: Create the HTML entry**

```html
<!doctype html>
<html lang="ja">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Autumn Portfolio</title>
    <meta
      name="description"
      content="Autumn themed portfolio landing page inspired by a seasonal flower market poster."
    />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

**Step 4: Create the minimal app bootstrap**

```tsx
// src/main.tsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
```

**Step 5: Install dependencies and verify the app starts**

Run: `npm install`
Expected: dependencies install successfully

Run: `npm run build`
Expected: build succeeds with an empty placeholder app

**Step 6: Commit**

```bash
git add package.json tsconfig.json tsconfig.node.json vite.config.ts index.html src/main.tsx src/App.tsx src/vite-env.d.ts
git commit -m "chore: scaffold autumn portfolio app"
```

### Task 2: Define the replaceable content schema

**Files:**
- Create: `src/data/eventPageContent.ts`
- Test: `src/data/eventPageContent.test.ts`
- Modify: `src/App.tsx`

**Step 1: Write the failing test**

```ts
import { describe, expect, it } from "vitest";
import { eventPageContent } from "./eventPageContent";

describe("eventPageContent", () => {
  it("contains the required sections for the page", () => {
    expect(eventPageContent.brand.japaneseName).toBeTruthy();
    expect(eventPageContent.event.title).toBeTruthy();
    expect(eventPageContent.access.address).toBeTruthy();
    expect(eventPageContent.assets.leafImages.length).toBeGreaterThan(0);
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/data/eventPageContent.test.ts`
Expected: FAIL because the data module does not exist yet

**Step 3: Write the minimal implementation**

```ts
export const eventPageContent = {
  brand: {
    topLabel: "NOKISAKI FLOWER MARKET",
    japaneseName: "軒先花屋",
    englishName: "NOKISAKI FLOWER MARKET",
    subheading: "軒先でひらく、ちいさなお花のマーケット",
  },
  event: {
    eyebrow: "HELLO AUTUMN!",
    title: "軒先花屋の秋空マーケット",
    dateYear: "2023",
    date: "10.22",
    weekday: "日",
    time: "10:00 - 15:00",
    venue: "ライトアップ駐車場",
  },
  intro: {
    body: "Replaceable intro copy goes here.",
    socialLabel: "nokisaki_flower",
    socialUrl: "https://instagram.com/",
  },
  message: {
    heading: "秋が駆け足でやってきました",
    body: "Replaceable seasonal copy goes here.",
  },
  access: {
    mapEmbedUrl: "https://www.google.com/maps",
    venueLabel: "開催場所 / 株式会社ライトアップ",
    address: "住所を差し替えてください",
    phone: "000-000-0000",
    parking: "6台",
  },
  links: {
    qrLabel: "スマートフォンでのアクセスはこちら",
    qrUrl: "https://example.com",
    qrImage: "/assets/qr-placeholder.svg",
  },
  assets: {
    logo: "/assets/logo-placeholder.svg",
    heroIllustration: "/assets/hero-placeholder.svg",
    leafImages: [
      "/assets/leaf-1.svg",
      "/assets/leaf-2.svg",
      "/assets/leaf-3.svg"
    ],
  },
};
```

**Step 4: Run test to verify it passes**

Run: `npm run test -- src/data/eventPageContent.test.ts`
Expected: PASS

**Step 5: Commit**

```bash
git add src/data/eventPageContent.ts src/data/eventPageContent.test.ts src/App.tsx
git commit -m "feat: define autumn page content schema"
```

### Task 3: Build the semantic page shell

**Files:**
- Create: `src/components/TopBar.tsx`
- Create: `src/components/HeroPanel.tsx`
- Create: `src/components/IntroPanel.tsx`
- Create: `src/components/SeasonMessagePanel.tsx`
- Create: `src/components/AccessPanel.tsx`
- Create: `src/components/QrPanel.tsx`
- Modify: `src/App.tsx`
- Test: `src/App.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the major poster sections", () => {
    render(<App />);
    expect(screen.getByText("NOKISAKI FLOWER MARKET")).toBeInTheDocument();
    expect(screen.getByText("軒先花屋の秋空マーケット")).toBeInTheDocument();
    expect(screen.getByText(/スマートフォンでのアクセスはこちら/)).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/App.test.tsx`
Expected: FAIL because the components and test dependencies are missing

**Step 3: Add the minimal implementation**

```tsx
export default function App() {
  return (
    <main>
      <TopBar />
      <section>
        <HeroPanel />
        <IntroPanel />
        <SeasonMessagePanel />
        <AccessPanel />
        <QrPanel />
      </section>
    </main>
  );
}
```

**Step 4: Install required test dependencies and pass the test**

Run: `npm install -D @testing-library/react @testing-library/jest-dom jsdom`
Expected: dependencies install successfully

Run: `npm run test -- src/App.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/App.tsx src/App.test.tsx src/components/TopBar.tsx src/components/HeroPanel.tsx src/components/IntroPanel.tsx src/components/SeasonMessagePanel.tsx src/components/AccessPanel.tsx src/components/QrPanel.tsx package.json
git commit -m "feat: add semantic autumn page sections"
```

### Task 4: Implement the desktop poster layout and visual system

**Files:**
- Create: `src/styles/reset.css`
- Create: `src/styles/theme.css`
- Create: `src/styles/app.css`
- Modify: `src/main.tsx`
- Modify: `src/App.tsx`
- Modify: `src/components/*.tsx`

**Step 1: Write the failing test**

Create a manual visual checkpoint instead of a unit test for this task.

**Step 2: Run the app and verify the current layout is visually incorrect**

Run: `npm run dev`
Expected: the app renders, but without the intended poster layout

**Step 3: Write the minimal implementation**

```css
:root {
  --page-bg: #f7ecd8;
  --text-main: #7a4b22;
  --accent: #b9872d;
  --panel-bg: rgba(255, 248, 236, 0.7);
}

body {
  margin: 0;
  background: var(--page-bg);
  color: var(--text-main);
}

.poster {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
}
```

**Step 4: Verify visually**

Run: `npm run dev`
Expected: desktop view now reads as a three-column autumn poster

**Step 5: Commit**

```bash
git add src/styles/reset.css src/styles/theme.css src/styles/app.css src/main.tsx src/App.tsx src/components
git commit -m "feat: implement desktop poster layout"
```

### Task 5: Add the decorative leaf layer

**Files:**
- Create: `src/components/FloatingLeaves.tsx`
- Create: `src/components/leafLayout.ts`
- Create: `public/assets/leaf-1.svg`
- Create: `public/assets/leaf-2.svg`
- Create: `public/assets/leaf-3.svg`
- Modify: `src/App.tsx`
- Modify: `src/styles/app.css`

**Step 1: Write the failing test**

```ts
import { describe, expect, it } from "vitest";
import { leafLayout } from "./leafLayout";

describe("leafLayout", () => {
  it("defines multiple decorative positions", () => {
    expect(leafLayout.desktop.length).toBeGreaterThan(8);
    expect(leafLayout.mobile.length).toBeGreaterThan(4);
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/components/leafLayout.test.ts`
Expected: FAIL because the layout file does not exist yet

**Step 3: Write the minimal implementation**

```ts
export const leafLayout = {
  desktop: [
    { top: "2%", left: "1%", size: 96, rotation: -12 },
    { top: "3%", left: "28%", size: 120, rotation: 8 }
  ],
  mobile: [
    { top: "1%", left: "0%", size: 88, rotation: -8 }
  ],
};
```

**Step 4: Run test and visually verify**

Run: `npm run test -- src/components/leafLayout.test.ts`
Expected: PASS

Run: `npm run dev`
Expected: leaves frame the composition without blocking core text

**Step 5: Commit**

```bash
git add src/components/FloatingLeaves.tsx src/components/leafLayout.ts src/components/leafLayout.test.ts public/assets/leaf-1.svg public/assets/leaf-2.svg public/assets/leaf-3.svg src/App.tsx src/styles/app.css
git commit -m "feat: add autumn leaf decoration layer"
```

### Task 6: Make the layout responsive for mobile

**Files:**
- Modify: `src/styles/app.css`
- Modify: `src/components/HeroPanel.tsx`
- Modify: `src/components/AccessPanel.tsx`
- Modify: `src/components/QrPanel.tsx`

**Step 1: Write the failing test**

Create a manual responsive checkpoint using browser devtools widths.

**Step 2: Verify the current mobile layout is incorrect**

Run: `npm run dev`
Expected: mobile view is cramped or preserves desktop proportions

**Step 3: Write the minimal implementation**

```css
@media (max-width: 840px) {
  .poster {
    grid-template-columns: 1fr;
  }

  .rightRail,
  .leftRail,
  .centerRail {
    min-height: auto;
  }
}
```

**Step 4: Verify visually**

Run: `npm run dev`
Expected: hero information appears in the first screen and text remains legible at mobile widths

**Step 5: Commit**

```bash
git add src/styles/app.css src/components/HeroPanel.tsx src/components/AccessPanel.tsx src/components/QrPanel.tsx
git commit -m "feat: optimize autumn page for mobile"
```

### Task 7: Add replaceable map, QR, and social link handling

**Files:**
- Modify: `src/components/AccessPanel.tsx`
- Modify: `src/components/QrPanel.tsx`
- Modify: `src/components/IntroPanel.tsx`
- Test: `src/components/panelLinks.test.tsx`

**Step 1: Write the failing test**

```tsx
import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("interactive links", () => {
  it("renders accessible social and QR links", () => {
    render(<App />);
    expect(screen.getByRole("link", { name: /nokisaki_flower/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /スマートフォンでのアクセスはこちら/ })).toBeInTheDocument();
  });
});
```

**Step 2: Run test to verify it fails**

Run: `npm run test -- src/components/panelLinks.test.tsx`
Expected: FAIL because accessible link names are not wired correctly yet

**Step 3: Write the minimal implementation**

```tsx
<a href={content.links.qrUrl} aria-label={content.links.qrLabel}>
  <img src={content.links.qrImage} alt="" />
</a>
```

**Step 4: Run test to verify it passes**

Run: `npm run test -- src/components/panelLinks.test.tsx`
Expected: PASS

**Step 5: Commit**

```bash
git add src/components/AccessPanel.tsx src/components/QrPanel.tsx src/components/IntroPanel.tsx src/components/panelLinks.test.tsx
git commit -m "feat: wire replaceable map qr and social links"
```

### Task 8: Verify against the captured reference

**Files:**
- Create: `docs/verification/autumn-reference-checklist.md`
- Modify: `package.json`

**Step 1: Create a simple verification checklist**

```md
- [ ] Desktop screenshot resembles the reference composition
- [ ] Mobile screenshot keeps the hero content above the fold
- [ ] Text contrast remains readable
- [ ] Replacing copy does not break the layout
```

**Step 2: Add a screenshot verification workflow**

Run: `npm run dev`
Expected: local server starts

Run: `npx --yes @playwright/cli@latest open http://localhost:5173`
Expected: local page opens in Playwright

Run: `npx --yes @playwright/cli@latest screenshot --full-page --filename output/playwright/local-autumn-desktop.png`
Expected: desktop screenshot is saved

**Step 3: Compare visually against existing reference captures**

Compare:
- `output/playwright/autumn-reference.png`
- `output/playwright/autumn-reference-mobile.png`
- local screenshots captured from the implementation

**Step 4: Commit**

```bash
git add docs/verification/autumn-reference-checklist.md package.json
git commit -m "test: add autumn visual verification checklist"
```
