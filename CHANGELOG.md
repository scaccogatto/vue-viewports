# Changelog

All notable changes to this project are documented here. The format is based on
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to
[Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Changed

- `engines.node` is now `>=24` (was `>=20`, which reached end of life in 2026-04). Node 24 is the only version tested in CI. The library itself runs in the browser, so this only affects tooling that enforces `engines`.
- `setupViewports` builds and sorts its `MediaQueryList` objects once per setup instead of on every `change` event.
- The `exports` map now nests `types` under the `import` and `require` conditions.
- README and JSDoc describe the hydration mismatch that `useViewport()`, `useMediaQuery()` and `$currentViewport` can cause in SSR apps, and how to avoid it with a mounted flag or `<ClientOnly>`.
- Tooling: the library is now type-checked with TypeScript 7 and linted with oxlint (ESLint and `vite-plugin-dts` are gone). Declarations are emitted by `tsc` as one file per module (`dist/index.d.ts` re-exports from `dist/core.d.ts`, `dist/plugin.d.ts`, ...) instead of a single bundled file, and the `.d.cts` twins are derived by `scripts/emit-cts-types.mjs`. The demo type-check still runs vue-tsc on TypeScript 6. The published declarations declare the same API, including the `$currentViewport` augmentation.

### Fixed

- `app.use(VueViewports)` and `setupViewports()` no longer throw `window is not defined` during SSR. Without `matchMedia` they register nothing, `$currentViewport` renders `undefined` and the injected ref stays `undefined`.
- CommonJS TypeScript consumers (`moduleResolution` `node16`/`nodenext`) now get CJS-flavored types from a new `dist/index.d.cts` instead of ESM types for the `.cjs` entry ("masquerading as ESM").

## [4.1.0] — 2026-07-17

### Added

- **`useMediaQuery(query)` composable** — a standalone reactive `matchMedia` wrapper, `Readonly<Ref<boolean>>`, independent of the named breakpoints. SSR-safe (`false` on the server), accepts a `string` or `Ref<string>` (a reactive query re-subscribes when it changes), and removes its listener automatically when the current effect scope is disposed.
- **Extended breakpoint `rule` forms**: a named breakpoint's `rule` can now be, in addition to the existing `min-width` length string, a `{ min?, max?, orientation? }` range object, or a raw media-query string (any string containing `(`). All three compile internally to a media-query string and are matched the same way; resolution for all-numeric configs is unchanged (byte-identical tie-breaking).

### Changed

- `prepublishOnly` now runs `typecheck && test && build` instead of just `build`, so a broken type or a failing test blocks `npm publish` before it ever reaches the registry.
- CI now runs the full lint/typecheck/test/build matrix on Node 24 only (single-version, latest LTS), dropping the earlier 20/22/24 matrix.
- Release workflow publishes with `npm publish --provenance` and skips the publish step when `name@version` is already on npm, so re-running the workflow for an already-published tag is a no-op instead of an error.

### Corrected

- The `unpkg`/`jsdelivr` entries and UMD build mentioned in the 4.0.0 notes below were never shipped; the package is ESM/CJS only via the `exports` map.

## [4.0.0] - 2026-06-28

Full **Vue 3 + TypeScript** rewrite with modern, best-in-class tooling.

### Breaking

- **Requires Vue 3.3+.** Vue 2 is no longer supported. Vue 2 users can stay on `vue-viewports@3`.
- Plugin installation moved from `Vue.use(...)` to `createApp(App).use(VueViewports, options)`.
- ESM-first package with proper `exports` map (ESM + CJS + UMD). The published `main` is now `./dist/vue-viewports.cjs`.

### Added

- **`useViewport()` composable** returning a `readonly` `Ref<ViewportMatch | undefined>` — the current viewport, reactive in every component, usable in `<script setup>`.
- **`setupViewports(viewports?)`** to (re)configure breakpoints imperatively; returns a teardown function and is idempotent.
- First-class **TypeScript types** (`ViewportConfig`, `ViewportMatch`, `ViewportConfigList`) and a single bundled `index.d.ts` via `vite-plugin-dts`.
- **Injectable** readonly ref via `viewportInjectionKey`.
- **Vitest** test suite (jsdom) with a single source-of-truth `matchMedia` mock that exercises real breakpoint switching; ~98% statement coverage.
- **GitHub Actions CI** (lint, typecheck, test, build on Node 20 and 22).
- npm discovery metadata: keywords, `homepage`, `bugs`, `unpkg`/`jsdelivr` entries.

### Fixed

- **`$currentViewport` is now fully reactive** ([#6](https://github.com/scaccogatto/vue-viewports/issues/6)). The previous plain-object store bypassed Vue's reactivity, so components never re-rendered on resize. State is now backed by a `ref`.
- Replaced the deprecated `MediaQueryList.addListener` with `addEventListener('change', …)`.

### Removed

- Webpack 3, Babel 6, ESLint 4, `core-js` 2 and the bundled `matchMedia` polyfill — replaced by Vite 8 (library mode), TypeScript 6, ESLint 10 (flat config) and the native `matchMedia` API.
- Legacy `dist/vue-viewports.js` UMD-only build.

### Notes

- The package keeps the name **`vue-viewports`** for continuity ([#8](https://github.com/scaccogatto/vue-viewports/issues/8), declined — renaming would break existing installs).
- The PhantomJS test task ([#2](https://github.com/scaccogatto/vue-viewports/issues/2)) is obsolete; testing is now Vitest + jsdom.

## [3.1.2] - earlier

Last Vue 2 release. See git history.

[Unreleased]: https://github.com/scaccogatto/vue-viewports/compare/v4.1.0...HEAD
