# Zapprex UI

**A modern, accessible, and customizable React UI component library built for developers.**

Build beautiful web applications faster with reusable components, consistent design patterns, and developer-friendly APIs.

<p align="center">
  <img src="https://img.shields.io/badge/React-18%2B-61DAFB?logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.7%2B-3178C6?logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.4%2B-06B6D4?logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/License-MIT-green.svg" alt="MIT License" />
  <img src="https://img.shields.io/badge/npm-@zapprex%2Fui-CB3837?logo=npm" alt="npm package" />
</p>

<p align="center">
  <a href="#features">Features</a> •
  <a href="#installation">Installation</a> •
  <a href="#usage">Usage</a> •
  <a href="#components">Components</a> •
  <a href="#documentation">Documentation</a> •
  <a href="#contributing">Contributing</a>
</p>

---

## Overview

**Zapprex UI** is a reusable React component library developed and maintained by [Zapprex Technologies](https://zapprex.com).

It aims to simplify frontend development by providing a collection of modern, reusable, accessible, and customizable UI components.

Whether you are building a SaaS dashboard, admin panel, business application, landing page, or enterprise platform, Zapprex UI helps you create consistent interfaces without repeatedly building common UI elements from scratch.

Our goal is to build a developer-friendly component ecosystem that prioritizes:

- Clean and consistent design.
- Reusable component architecture.
- Accessibility and usability.
- TypeScript-first development.
- Flexible customization.
- Responsive user interfaces.
- Simple integration into existing React projects.

## Features

- **Reusable Components:** A growing collection of UI components for modern web applications.
- **TypeScript Support:** Strongly typed component properties and APIs.
- **Customizable Design:** Flexible styling, variants, sizes, and themes.
- **Accessible Interfaces:** Accessibility-conscious components and keyboard interactions.
- **Responsive Design:** Components designed for desktop, tablet, and mobile interfaces.
- **Developer Friendly:** Simple APIs, predictable behavior, and clear documentation.
- **Modern React:** Built for modern React applications.
- **Consistent Design System:** Shared design tokens, spacing, colors, and typography.
- **Open Source:** Community contributions, feedback, and improvements are welcome.

## Installation

Install Zapprex UI using npm:

```bash
npm install @zapprex/ui
```

Using pnpm:

```bash
pnpm add @zapprex/ui
```

Using Yarn:

```bash
yarn add @zapprex/ui
```

Using Bun:

```bash
bun add @zapprex/ui
```

> Note: The package installation and public npm release will be available once the initial package has been published.

## Usage

Import the components you need into your React application.

Example:

```tsx
import { Button } from "@zapprex/ui";

export default function App() {
  return (
    <div>
      <h1>Welcome to Zapprex UI</h1>

      <Button variant="primary">
        Get Started
      </Button>
    </div>
  );
}
```

### Using components with TypeScript

```tsx
import { Button } from "@zapprex/ui";

function Example() {
  return (
    <Button
      variant="primary"
      size="lg"
      onClick={() => {
        console.log("Button clicked");
      }}
    >
      Save Changes
    </Button>
  );
}

export default Example;
```

*Component APIs shown above are illustrative and will be finalized as the corresponding components are implemented.*

## Components

Zapprex UI will organize components into the following categories.

### 1. Basic Components

| Component | Description |
|---|---|
| Button | Customizable buttons with variants and sizes |
| Input | Flexible text input fields |
| Textarea | Multi-line text input |
| Label | Accessible form labels |
| Badge | Status and category indicators |
| Avatar | User profile images and initials |
| Separator | Visual content separators |
| Skeleton | Loading placeholders |

### 2. Layout Components

| Component | Description |
|---|---|
| Card | Flexible content containers |
| Container | Consistent content width |
| Grid | Responsive grid layouts |
| Stack | Vertical and horizontal layouts |
| Tabs | Tab-based content navigation |
| Accordion | Expandable content sections |
| Aspect Ratio | Consistent media proportions |

### 3. Form Components

| Component | Description |
|---|---|
| Checkbox | Checkbox input |
| Radio Group | Single-choice selection |
| Switch | Toggle controls |
| Select | Dropdown selection |
| Date Picker | Date selection |
| Combobox | Searchable selection |
| Form | Form composition and validation integration |
| File Upload | File selection and upload interface |

### 4. Feedback Components

| Component | Description |
|---|---|
| Alert | Informational and warning messages |
| Toast | Temporary notifications |
| Dialog | Modal interactions |
| Alert Dialog | Confirmation dialogs |
| Tooltip | Contextual information |
| Progress | Progress indicators |
| Spinner | Loading indicator |

### 5. Navigation Components

| Component | Description |
|---|---|
| Breadcrumb | Navigation hierarchy |
| Dropdown Menu | Contextual menu options |
| Navigation Menu | Website navigation |
| Pagination | Page navigation |
| Command Menu | Keyboard-driven command interface |

### 6. Data Display Components

| Component | Description |
|---|---|
| Data Table | Structured data presentation |
| Stat Card | KPI and analytics display |
| Progress Bar | Data progress visualization |
| Calendar | Calendar interface |
| Timeline | Chronological activities |
| Empty State | Empty content presentation |
| Chart Container | Chart layout and presentation |

### 7. Advanced Widgets

Future releases may include:

- Advanced data tables.
- Dashboard analytics widgets.
- Activity feeds.
- Notification centers.
- File management interfaces.
- Search and filtering interfaces.
- Command palette.
- Multi-step forms.
- Advanced date and time selection.

> Component availability will be documented as features are released. The roadmap describes planned functionality, not necessarily components already available.

## Theming and Customization

Zapprex UI aims to provide flexible styling without forcing developers into a single visual design.

Planned customization capabilities include:

- Light and dark themes.
- Custom color palettes.
- Typography configuration.
- Component variants.
- Custom spacing and sizing.
- Border radius configuration.
- CSS variables and design tokens.
- Custom class names where supported.

Example of a proposed theme configuration:

```tsx
const theme = {
  colors: {
    primary: "#6366F1",
    secondary: "#64748B",
    background: "#FFFFFF",
    foreground: "#111827",
  },
  radius: {
    default: "0.5rem",
  },
};
```

The final theme API will be documented with the first stable release.

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| React | `>=18` (dev `^19.0.0`) | UI component framework |
| TypeScript | `^5.7.2` | Type safety |
| Tailwind CSS | `^3.4.17` | Utility-first styling |
| Radix UI | Planned | Accessible UI primitives where appropriate |
| Lucide React | `^0.468.0` | Icon library |
| Vite | Planned | Documentation and playground development |
| tsup | `^8.3.5` | Package bundling |
| Vitest | `^2.1.8` | Unit testing |
| React Testing Library | `^16.1.0` | Component testing |
| pnpm | `9.15.0` | Package management |
| Node.js | `>=20` | JavaScript runtime |
| GitHub Actions | `v4` | CI/CD automation |
| npm | — | Package distribution |

## Browser Support

The target is modern evergreen browsers:

- Google Chrome
- Mozilla Firefox
- Microsoft Edge
- Safari

Browser and framework compatibility will be verified through testing as the library develops.

## Project Structure

The repository is planned with a modular architecture:

```text
zapprex-ui/
│
├── packages/
│   └── react/
│       ├── src/
│       │   ├── components/
│       │   │   ├── button/
│       │   │   ├── input/
│       │   │   ├── card/
│       │   │   ├── dialog/
│       │   │   ├── dropdown/
│       │   │   └── ...
│       │   │
│       │   ├── hooks/
│       │   ├── providers/
│       │   ├── styles/
│       │   ├── utils/
│       │   └── index.ts
│       │
│       └── package.json
│
├── apps/
│   ├── docs/
│   └── playground/
│
├── examples/
│   ├── vite-react/
│   └── nextjs/
│
├── .github/
│   ├── ISSUE_TEMPLATE/
│   ├── workflows/
│   └── PULL_REQUEST_TEMPLATE.md
│
├── README.md
├── LICENSE
├── CONTRIBUTING.md
├── CODE_OF_CONDUCT.md
├── CHANGELOG.md
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.json
```

## Framework Compatibility

The initial library is focused on React.

| Framework | Support |
|---|---|
| React | Primary target |
| Next.js | Planned compatibility through React |
| Vite + React | Planned compatibility |
| Remix / React Router | React-based integration |
| Angular | Not directly supported |
| Vue / Nuxt | Not directly supported |

Because Zapprex UI is a React component library, it is not directly compatible with Angular or Vue. Separate framework adapters may be explored in the future.

## Documentation

Documentation will provide:

- Installation instructions.
- Component API references.
- Live component previews.
- Usage examples.
- Customization guides.
- Accessibility information.
- Integration examples.
- Migration and release notes.

Documentation website: **[Coming Soon]**

## Development

We welcome developers who want to contribute to Zapprex UI.

### Prerequisites

Make sure you have:

- Node.js 20 or later.
- pnpm.
- Git.
- Basic knowledge of React and TypeScript.

### Clone the repository

```bash
git clone https://github.com/Zapprex-Technologies/zapprex-ui.git

cd zapprex-ui
```

### Install dependencies

```bash
pnpm install
```

### Start development

```bash
pnpm dev
```

### Build the project

```bash
pnpm build
```

### Run tests

```bash
pnpm test
```

*Development commands will be finalized in the root package.json as the project is initialized.*

## Contributing

We welcome contributions from developers, designers, and open-source enthusiasts.

You can contribute by:

- Reporting bugs.
- Suggesting new components.
- Improving existing components.
- Fixing accessibility issues.
- Improving documentation.
- Writing tests.
- Submitting pull requests.
- Reviewing proposed changes.

### Contribution Guidelines

1. Fork the repository.
2. Create a feature branch.
3. Implement your changes.
4. Add or update tests.
5. Ensure the project builds successfully.
6. Submit a pull request with a clear description.

Example:

```bash
git checkout -b feat/add-button-component

git add .

git commit -m "feat: add button component"

git push origin feat/add-button-component
```

Read [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## Roadmap

Our development roadmap is focused on building a reliable and production-ready UI ecosystem.

### Phase 1 – Foundation

- [x] Repository initialization.
- [x] Monorepo configuration.
- [x] TypeScript setup.
- [x] Build and package configuration.
- [x] Design token system.
- [x] Basic component architecture.

### Phase 2 – Core Components

- [x] Button.
- [x] Input.
- [x] Textarea.
- [x] Label.
- [x] Badge.
- [x] Avatar.
- [x] Card.
- [x] Separator.
- [x] Skeleton.
- [x] Progress.

### Phase 3 – Advanced Components

- [x] Dialog.
- [x] Dropdown Menu.
- [x] Tooltip.
- [x] Tabs.
- [x] Accordion.
- [x] Select.
- [x] Checkbox.
- [x] Switch.
- [x] Toast.
- [x] Data Table.

### Phase 4 – Developer Experience

- [x] Documentation website.
- [x] Interactive playground.
- [x] React examples.
- [x] Next.js examples.
- [x] Component testing.
- [ ] Accessibility testing.
- [ ] Performance optimization.

### Phase 5 – Release

- [x] npm package configuration.
- [x] GitHub Actions CI.
- [x] Automated release workflow.
- [x] npm beta release.
- [ ] Stable v1.0.0 release.
- [ ] Community contribution program.

## Versioning

Zapprex UI follows Semantic Versioning:

`MAJOR.MINOR.PATCH`

For example:

- `0.1.0` – Initial development release.
- `0.2.0` – New component additions.
- `0.3.0` – Improvements and additional features.
- `1.0.0` – First stable production release.

## License

Zapprex UI is licensed under the MIT License.

You are free to use, modify, distribute, and contribute to the project under the terms of the MIT License.

See the [LICENSE](LICENSE) file for details.

## Community and Support

We appreciate feedback and contributions from the developer community.

- **GitHub:** [Zapprex Technologies](https://github.com/Zapprex-Technologies)
- **Repository:** [zapprex-ui](https://github.com/Zapprex-Technologies/zapprex-ui)
- **Website:** [https://zapprex.com](https://zapprex.com)
- **Issues:** [GitHub Issues](https://github.com/Zapprex-Technologies/zapprex-ui/issues)

## About Zapprex Technologies

Zapprex Technologies is a software development company focused on building modern digital products, web applications, mobile applications, AI solutions, and scalable software infrastructure.

Zapprex UI is part of our commitment to creating useful developer tools and contributing to the open-source ecosystem.

**Built with care by Zapprex Technologies.**

Website: https://zapprex.com

---

<p align="center">
  <strong>Build better interfaces. Build faster with Zapprex UI.</strong>
</p>

<p align="center">
  Made for developers, by developers.
</p>
