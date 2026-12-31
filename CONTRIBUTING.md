# Contributing to Zapprex UI

Thank you for your interest in contributing to **Zapprex UI**!

## Prerequisites

- **Node.js** 20 or later
- **pnpm**
- **Git**
- Familiarity with React and TypeScript

## Getting Started

1. Fork the repository on GitHub.
2. Clone your fork:

```bash
git clone https://github.com/Zapprex-Technologies/zapprex-ui.git
cd zapprex-ui
```

3. Install dependencies:

```bash
pnpm install
```

4. Start development:

```bash
pnpm dev
```

## Development Scripts

- `pnpm dev` — Start development mode
- `pnpm build` — Build all workspace packages
- `pnpm test` — Run tests across workspace packages
- `pnpm typecheck` — Run TypeScript type checking

## Submitting Changes

1. Create a feature branch from `main`:

```bash
git checkout -b feat/add-button-component
```

2. Implement your changes and add or update tests.
3. Ensure the project builds and passes tests:

```bash
pnpm build
pnpm test
pnpm typecheck
```

4. Commit your changes with a clear message (e.g., `feat: add button component`).
5. Push your branch and open a Pull Request.

## Code of Conduct

Please note that this project is released with a [Code of Conduct](CODE_OF_CONDUCT.md). By participating in this project you agree to abide by its terms.
