# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Actual project state (differs from AGENTS.md)

AGENTS.md describes a TypeScript setup (`wdio.conf.ts`, `*.e2e.ts`), but the repo is currently **plain JavaScript (ES modules, `"type": "module"`)**. Use the real paths:

- Config: `wdio.conf.js`. Specs glob: `./test/specs/**/*.js`. Page objects: `test/pageobjects/*.js`.
- Required env vars, kept in `.env` (git-ignored, loaded at the top of `wdio.conf.js`; shell values win): `BASE_URL`, `TEST_USERNAME`, `TEST_PASSWORD`. The config adds a trailing `/` to `BASE_URL`, so open pages with relative paths (`browser.url('account/cases')`), never by concatenating `BASE_URL`. `LoginPage.js` throws a clear error if any is missing. Never print or commit `.env` values.
- Run all tests: `npm run wdio` (or `npx wdio run ./wdio.conf.js`)
- Run one spec: `npx wdio run ./wdio.conf.js --spec test/specs/NewCaseFullTest.e2e.js`
- `wdio session export` examples in the skill write `.ts` files; use a `.js` path instead, or it won't match the specs glob.
- There is no build, lint, or TypeScript step. No `test-results/` trace output is configured yet (only the `spec` reporter).

If converting to TypeScript, the skill suggests: `npm init wdio@latest . -- --yes --typescript --framework mocha --browsers chrome --reporters spec`.

## Architecture

- WebdriverIO v10, local runner, Mocha (BDD, 60s test timeout), Chrome only, `spec` reporter, `waitforTimeout` 10s.
- Two specs, each covering one pop up of the CaseWork app: `NewCaseFullTest.e2e.js` and `AddTaskFullTest.e2e.js`. Each logs in once in `before` via `Session.js` → `LoginPage.js`.
- Page objects: `NewCasePage.js` / `AddTaskPage.js` are base classes (open the pop up, `pick`, `pickFirst`, save/create); one subclass per test area (`NewCaseBillingPage.js`, `AddTaskTabsPage.js`, …). Each module exports a singleton instance; the base classes are also exported as named classes for extending.
- **All selectors live in `Selectors.js`** (`LOGIN`, `COMMON`, `NEW_CASE`, `ADD_TASK`). They were checked against the live site, except the few still marked TODO; change them there only.
- `Helpers.js`: `stamp()` names test records `AUTO <prefix> <timestamp>`; `clearField()` (React-safe clear); `readCounter()`; `isGreyedOut()`; `whileOffline()` (always restores the network); dialog tracking (`watchDialogs`, `dialogsSeen`, `dialogShown`).
- `$()` is strict in WDIO v10: it throws if a selector matches more than one element. Use `$$(sel)[0]` for "first of many" (e.g. `$$(C.options)[0]`).
- Browser dialogs are auto-dismissed unless listened for; `login()` registers a listener that records and accepts them. Don't use `isAlertOpen()`/`acceptAlert()`.
- `throttleNetwork` (offline tests) needs `puppeteer-core` (installed) and only works in local Chrome.
- Globals (`$`, `$$`, `browser`, `expect`) are injected; import local modules with explicit `.js` extensions (ESM).
