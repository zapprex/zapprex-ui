# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.1] - 2026-12-31

### Added

- Package `README.md` for `@zpxjs/ui` on npm.

## [1.0.0] - 2026-12-31

### Added

- All 42 UI components across Basic, Layout, Form, Feedback, Navigation, and Data Display categories (`@zpxjs/ui`).
- Design token system (`@zpxjs/ui/styles`) with light and dark theme support via `ThemeProvider` and `useTheme`.
- Interactive playground (`apps/playground`), documentation site (`apps/docs`), and starter examples (`examples/vite-react`, `examples/nextjs`).
- Automated accessibility testing with `vitest-axe` / `axe-core` and tree-shakable ESM/CJS builds with `tsup`.
- GitHub Actions CI and automated npm release workflow.

## [Unreleased]

### Added

- Initial monorepo workspace and folder structure (`packages/react`, `apps/docs`, `apps/playground`, `examples/vite-react`, `examples/nextjs`).
- Root configuration (`package.json`, `pnpm-workspace.yaml`, `tsconfig.json`).
- `@zapprex/ui` React package scaffold (`packages/react/package.json`, `packages/react/tsconfig.json`, `packages/react/src/index.ts`).
- Community and GitHub templates (`CONTRIBUTING.md`, `CODE_OF_CONDUCT.md`, `.github/`).
