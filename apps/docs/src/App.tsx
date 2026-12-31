import { useState } from "react";
import {
  Alert,
  AlertDescription,
  AlertTitle,
  Avatar,
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  Container,
  Input,
  Label,
  ProgressBar,
  Separator,
  Stack,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  ThemeProvider,
  useTheme,
} from "@zapprex/ui";

type SectionId =
  | "getting-started"
  | "basic"
  | "layout"
  | "form"
  | "feedback";

const sections: { id: SectionId; label: string }[] = [
  { id: "getting-started", label: "Getting Started" },
  { id: "basic", label: "Basic Components" },
  { id: "layout", label: "Layout & Cards" },
  { id: "form", label: "Form Controls" },
  { id: "feedback", label: "Feedback" },
];

function DocsShell() {
  const { resolvedMode, setMode } = useTheme();
  const [activeSection, setActiveSection] =
    useState<SectionId>("getting-started");

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors">
      <header className="border-b border-border">
        <Container className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-lg font-bold">Zapprex UI</span>
            <Badge variant="outline" size="sm">
              v0.1.0
            </Badge>
          </div>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setMode(resolvedMode === "dark" ? "light" : "dark")}
          >
            {resolvedMode === "dark" ? "Light Mode" : "Dark Mode"}
          </Button>
        </Container>
      </header>

      <Container className="grid gap-8 py-8 md:grid-cols-[220px_1fr]">
        <aside className="space-y-1">
          {sections.map((section) => (
            <button
              key={section.id}
              type="button"
              onClick={() => setActiveSection(section.id)}
              className={`block w-full rounded px-3 py-2 text-left text-sm font-medium transition-colors ${
                activeSection === section.id
                  ? "bg-muted text-foreground"
                  : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
              }`}
            >
              {section.label}
            </button>
          ))}
        </aside>

        <main className="space-y-6">
          {activeSection === "getting-started" && (
            <Card>
              <CardHeader>
                <CardTitle>Installation</CardTitle>
                <CardDescription>
                  Install @zapprex/ui and import the theme stylesheet.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Stack gap="sm">
                  <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
                    {`pnpm add @zapprex/ui`}
                  </pre>
                  <pre className="overflow-x-auto rounded bg-muted p-4 text-xs">
                    {`import { Button, ThemeProvider } from "@zapprex/ui";\nimport "@zapprex/ui/styles";`}
                  </pre>
                </Stack>
              </CardContent>
            </Card>
          )}

          {activeSection === "basic" && (
            <Card>
              <CardHeader>
                <CardTitle>Basic Components</CardTitle>
                <CardDescription>
                  Buttons, badges, avatars, and text inputs.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Stack gap="md">
                  <Stack direction="horizontal" gap="sm" align="center">
                    <Button variant="primary">Primary</Button>
                    <Button variant="secondary">Secondary</Button>
                    <Button variant="outline">Outline</Button>
                    <Button variant="ghost">Ghost</Button>
                  </Stack>
                  <Separator />
                  <Stack direction="horizontal" gap="sm" align="center">
                    <Avatar fallback="ZP" />
                    <Badge>Stable</Badge>
                    <Badge variant="secondary">React 18+</Badge>
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          )}

          {activeSection === "layout" && (
            <Tabs defaultValue="preview">
              <TabsList>
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="usage">Usage</TabsTrigger>
              </TabsList>
              <TabsContent value="preview">
                <Card>
                  <CardHeader>
                    <CardTitle>Layout System</CardTitle>
                    <CardDescription>
                      Container, Grid, Stack, Tabs, and Accordion.
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">
                      Compose responsive layouts with consistent spacing tokens.
                    </p>
                  </CardContent>
                </Card>
              </TabsContent>
              <TabsContent value="usage">
                <pre className="rounded bg-muted p-4 text-xs">
                  {`<Container size="xl"><Stack gap="md">...</Stack></Container>`}
                </pre>
              </TabsContent>
            </Tabs>
          )}

          {activeSection === "form" && (
            <Card>
              <CardHeader>
                <CardTitle>Form Controls</CardTitle>
                <CardDescription>
                  Accessible inputs, labels, checkboxes, and switches.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <Stack gap="md" className="max-w-sm">
                  <div className="space-y-1.5">
                    <Label htmlFor="docs-email" required>
                      Email
                    </Label>
                    <Input id="docs-email" placeholder="dev@zapprex.com" />
                  </div>
                  <Stack direction="horizontal" align="center" justify="between">
                    <Checkbox label="Subscribe to updates" />
                    <Switch aria-label="Enable notifications" />
                  </Stack>
                </Stack>
              </CardContent>
            </Card>
          )}

          {activeSection === "feedback" && (
            <Stack gap="md">
              <Alert variant="info">
                <AlertTitle>Documentation Preview</AlertTitle>
                <AlertDescription>
                  All 42 Zapprex UI components are ready for use.
                </AlertDescription>
              </Alert>
              <ProgressBar label="Library Completion" value={100} showValue />
            </Stack>
          )}
        </main>
      </Container>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultMode="light">
      <DocsShell />
    </ThemeProvider>
  );
}
