# @zpxjs/ui

A modern, accessible, and customizable React UI component library built with TypeScript and Tailwind CSS.

## Installation

```bash
npm install @zpxjs/ui
```

```bash
pnpm add @zpxjs/ui
```

## Quick Start

Import the theme stylesheet once in your app entry file (e.g., `main.tsx` or `globals.css`):

```tsx
import "@zpxjs/ui/styles";
```

Wrap your application with `ThemeProvider` and use any component:

```tsx
import { Button, ThemeProvider } from "@zpxjs/ui";

export default function App() {
  return (
    <ThemeProvider defaultMode="light">
      <Button variant="primary" size="lg">
        Get Started
      </Button>
    </ThemeProvider>
  );
}
```

## Components

- **Basic:** `Button`, `Input`, `Textarea`, `Label`, `Badge`, `Avatar`, `Separator`, `Skeleton`
- **Layout:** `Card`, `Container`, `Grid`, `Stack`, `Tabs`, `Accordion`, `AspectRatio`
- **Form:** `Checkbox`, `RadioGroup`, `Switch`, `Select`, `DatePicker`, `Combobox`, `Form`, `FileUpload`
- **Feedback:** `Alert`, `Toast`, `ToastProvider`, `Dialog`, `AlertDialog`, `Tooltip`, `Progress`, `Spinner`
- **Navigation:** `Breadcrumb`, `DropdownMenu`, `NavigationMenu`, `Pagination`, `CommandMenu`
- **Data Display:** `DataTable`, `StatCard`, `ProgressBar`, `Calendar`, `Timeline`, `EmptyState`, `ChartContainer`

## Documentation & Source

- Repository: https://github.com/zapprex/zapprex-ui
- Website: https://zapprex.com

## License

MIT © Zapprex Technologies
