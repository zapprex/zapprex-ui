import { useState } from "react";
import { Button, Input, Textarea, ThemeProvider, useTheme } from "@zapprex/ui";

function PlaygroundContent() {
  const { resolvedMode, setMode } = useTheme();
  const [loading, setLoading] = useState(false);

  const handleLoadingDemo = () => {
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <main className="min-h-screen bg-background text-foreground p-8 transition-colors">
      <div className="mx-auto max-w-3xl space-y-10">
        <header className="flex items-center justify-between border-b border-border pb-4">
          <div>
            <h1 className="text-2xl font-bold">Zapprex UI Playground</h1>
            <p className="text-sm text-muted-foreground">
              Interactive component preview
            </p>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setMode(resolvedMode === "dark" ? "light" : "dark")}
          >
            {resolvedMode === "dark" ? "Light Mode" : "Dark Mode"}
          </Button>
        </header>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Button Variants</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button variant="primary">Primary</Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="outline">Outline</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="destructive">Destructive</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Button Sizes</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button size="sm">Small</Button>
            <Button size="md">Medium</Button>
            <Button size="lg">Large</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Button States</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Button loading={loading} onClick={handleLoadingDemo}>
              {loading ? "Saving..." : "Click to Load"}
            </Button>
            <Button disabled>Disabled</Button>
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Inputs</h2>
          <div className="grid max-w-md gap-3">
            <Input size="sm" placeholder="Small input" />
            <Input placeholder="Default medium input" />
            <Input size="lg" placeholder="Large input" />
            <Input error placeholder="Error state input" />
            <Input disabled placeholder="Disabled input" />
          </div>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Textarea</h2>
          <div className="grid max-w-md gap-3">
            <Textarea size="sm" placeholder="Small textarea" />
            <Textarea placeholder="Default medium textarea" />
            <Textarea error placeholder="Error state textarea" />
            <Textarea disabled placeholder="Disabled textarea" />
          </div>
        </section>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultMode="light">
      <PlaygroundContent />
    </ThemeProvider>
  );
}
