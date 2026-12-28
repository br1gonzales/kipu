# Kipu — Consuming App Team (Uses Design System from `br1gonzales/hilos`)

This repository simulates a **real product squad ("Kipu")** building a mobile screen from the Figma file using our **separate Design System repository (`br1gonzales/hilos`)** — zero copy-pasted component code, zero raw hex colors, and full compile-time accessibility enforcement.

---

## Where Is Our Design System & How Does Kipu Import It?

```mermaid
flowchart LR
    Figma["Figma (Free Plan)<br/>RN 0.88 Multi-Brand Tokens"] -->|"Local Plugin API<br/>figma-export.json"| DS["br1gonzales/hilos<br/>(Design System Team)<br/>@ds/tokens + @ds/ui"]
    DS -->|"Release v1.0.0<br/>Tarballs / GitHub Packages"| Kipu["br1gonzales/kipu<br/>(Product App Team)<br/>TransferNoteScreen.tsx"]
```

- **Design System repo (source of truth):** `https://github.com/br1gonzales/hilos`
  - `@ds/tokens` — W3C DTCG 3-tier tokens compiled by **Style Dictionary v4** (3 brands × Light/Dark).
  - `@ds/ui` — Atomic Design **React Native 0.88** components (compile-time a11y, Reanimated v4, Froala WebView + XSS sanitizer).
- **How Kipu imports it (2 ways):**
  1. **Active here (`vendor/*.tgz`):** Installed as versioned tarballs (`npm pack`) in `package.json` — works cleanly even while `br1gonzales/hilos` stays **private**.
  2. **Enterprise production alternative (`.npmrc.github-packages.example`):** Publish `@br1gonzales/ds-tokens` & `@br1gonzales/ds-ui` with **Changesets** to **GitHub Packages** (`npm.pkg.github.com`) and install via semver (`^1.0.0`).

---

## What Kipu Demonstrates (Exact Multiplica Job Requirements)

1. **Zero Hardcoded Hex Colors** (`__tests__/kipuIntegration.test.mjs`): Every screen color, radius, font family, and spacing token comes from `useTheme()` (`@ds/tokens`).
2. **Multi-Brand & Dark Mode Switching** (`src/App.tsx` + `TransferNoteScreen.tsx`): Switches between **Brand A (Fintech)**, **Brand B (Retail)**, and **Brand C (Telecom)** × **Light / Dark** in real time.
3. **Router Decoupling** (`src/navigation/types.ts`): `React Navigation` types live **in Kipu**, never inside `@ds/ui`.
4. **Compile-Time Accessibility Guard** (`src/screens/A11yCompileGuard.tsx`): Uses `@ts-expect-error` to prove `tsc` **blocks the build** if a Kipu dev renders `<Button iconOnly />` without `accessibilityLabel`.
5. **Safe Rich-Text & 60fps Gestures**: Uses `@ds/ui`'s `FroalaRichTextEditor` (static WebView + allowlist HTML sanitizer) and `DismissibleSheet` (Reanimated v4 + `scheduleOnRN`).

---

## How Figma Token Updates Reach Kipu (Real Team Flow)

1. Designer updates a color in Figma → exports `figma-export.json` via `figma-plugin/` (in `br1gonzales/hilos`).
2. Design System team runs `npm run import:figma`, `npm run build:tokens`, `npm test` (WCAG 2.1 AA contrast gate!).
3. Release team bumps version (`1.0.0 → 1.1.0`) and publishes new `@ds/tokens` / `@ds/ui` packages.
4. Kipu bumps the dependency version (`1.0.0 → 1.1.0`), runs CI, and ships — **zero edits to `TransferNoteScreen.tsx`**.

## Run Locally

```bash
npm ci
npm run typecheck   # Strict TS check + @ts-expect-error a11y compile guard
npm test            # Token integrity, zero-hex rule & boundary assertions
```
