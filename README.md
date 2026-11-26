# Toolshop Playwright + TypeScript Debugging Lab

Welcome! This repository contains an existing Playwright + TypeScript test suite for **Practice Software Testing (Toolshop)** that is currently failing due to UI changes, async race conditions, assertion mismatches, and TypeScript errors.

## Setup

1. Clone this repository:
   ```bash
   git clone https://github.com/VickyMutai/automation-test-suite.git
   cd automation-test-suiteee
   ```
2. Install dependencies and browsers:
   ```bash
   npm install
   npx playwright install
   ```

## Your Mission

Run the test suite in interactive UI mode:

```bash
npx playwright test --ui
```

Diagnose and fix all **7 bugs** across `types/`, `pages/`, and `tests/` until:

1. `npx tsc --noEmit` passes with **0 TypeScript errors**.
2. `npx playwright test` passes **all tests** cleanly.

## Bonus Challenge: App Bug vs. Test Bug Triage

Once all tests pass, open `playwright.config.ts` and change `baseURL` to:
`https://practicesoftwaretesting.com`
Re-run the suite and document which failures are **real application bugs** versus **test automation bugs**.
U