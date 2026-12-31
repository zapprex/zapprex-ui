import { useState } from "react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  AlertTitle,
  AspectRatio,
  Avatar,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Calendar,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  ChartContainer,
  Checkbox,
  Combobox,
  CommandMenu,
  Container,
  DataTable,
  DatePicker,
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  EmptyState,
  FileUpload,
  Form,
  FormDescription,
  FormField,
  FormLabel,
  Grid,
  Input,
  Label,
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  Pagination,
  Progress,
  ProgressBar,
  RadioGroup,
  RadioGroupItem,
  Select,
  Separator,
  Skeleton,
  Spinner,
  Stack,
  StatCard,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
  Textarea,
  ThemeProvider,
  Timeline,
  TimelineItem,
  ToastProvider,
  Tooltip,
  useTheme,
  useToast,
} from "@zapprex/ui";

function PlaygroundContent() {
  const { resolvedMode, setMode } = useTheme();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [cmdOpen, setCmdOpen] = useState(false);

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
          <h2 className="text-lg font-semibold">Labels &amp; Inputs</h2>
          <div className="grid max-w-md gap-3">
            <div className="space-y-1.5">
              <Label htmlFor="playground-email" required>
                Email
              </Label>
              <Input id="playground-email" placeholder="you@example.com" />
            </div>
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

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Badges &amp; Avatars</h2>
          <div className="flex flex-wrap items-center gap-3">
            <Avatar size="sm" fallback="SM" />
            <Avatar size="md" fallback="ZP" />
            <Avatar size="lg" fallback="UI" />
            <Badge>Default</Badge>
            <Badge variant="secondary">Secondary</Badge>
            <Badge variant="outline">Outline</Badge>
            <Badge variant="destructive">Destructive</Badge>
            <Badge size="sm">Small</Badge>
          </div>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Layout &amp; Card</h2>
          <Container size="full" className="px-0">
            <Grid columns={2} gap="md">
              <Card>
                <CardHeader>
                  <CardTitle>Card Title</CardTitle>
                  <CardDescription>
                    Card with Stack &amp; Skeleton
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <Stack gap="sm">
                    <Skeleton className="h-4 w-3/4" />
                    <Skeleton className="h-4 w-1/2" />
                  </Stack>
                </CardContent>
                <CardFooter>
                  <Button size="sm">Action</Button>
                </CardFooter>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Aspect Ratio (16:9)</CardTitle>
                  <CardDescription>Consistent media container</CardDescription>
                </CardHeader>
                <CardContent>
                  <AspectRatio ratio={16 / 9} className="rounded bg-muted">
                    <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
                      16:9 Preview
                    </div>
                  </AspectRatio>
                </CardContent>
              </Card>
            </Grid>
          </Container>
        </section>

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Tabs &amp; Accordion</h2>
          <Tabs defaultValue="tab-1">
            <TabsList>
              <TabsTrigger value="tab-1">Overview</TabsTrigger>
              <TabsTrigger value="tab-2">Details</TabsTrigger>
            </TabsList>
            <TabsContent value="tab-1">
              <Accordion type="single" defaultValue="faq-1">
                <AccordionItem value="faq-1">
                  <AccordionTrigger>What is Zapprex UI?</AccordionTrigger>
                  <AccordionContent>
                    A modern, accessible React component library.
                  </AccordionContent>
                </AccordionItem>
                <AccordionItem value="faq-2">
                  <AccordionTrigger>Does it support dark mode?</AccordionTrigger>
                  <AccordionContent>
                    Yes, via CSS variables and ThemeProvider.
                  </AccordionContent>
                </AccordionItem>
              </Accordion>
            </TabsContent>
            <TabsContent value="tab-2">
              <p className="text-sm text-muted-foreground">
                Additional tab content goes here.
              </p>
            </TabsContent>
          </Tabs>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Form Controls</h2>
          <Form className="max-w-md" onSubmit={(e) => e.preventDefault()}>
            <FormField>
              <FormLabel htmlFor="pg-select">Framework</FormLabel>
              <Select
                id="pg-select"
                defaultValue="react"
                options={[
                  { label: "React", value: "react" },
                  { label: "Next.js", value: "nextjs" },
                ]}
              />
            </FormField>

            <FormField>
              <FormLabel>Searchable Combobox</FormLabel>
              <Combobox
                aria-label="Searchable Combobox"
                placeholder="Search stack..."
                options={[
                  { label: "React", value: "react" },
                  { label: "TypeScript", value: "ts" },
                  { label: "Tailwind CSS", value: "tailwind" },
                ]}
              />
            </FormField>

            <FormField>
              <FormLabel htmlFor="pg-date">Release Date</FormLabel>
              <DatePicker id="pg-date" />
              <FormDescription>Select a target release date.</FormDescription>
            </FormField>

            <Stack direction="horizontal" align="center" justify="between">
              <Checkbox label="Enable notifications" />
              <Switch aria-label="Dark mode toggle" />
            </Stack>

            <RadioGroup defaultValue="pro" orientation="horizontal">
              <RadioGroupItem value="free" label="Free" />
              <RadioGroupItem value="pro" label="Pro" />
            </RadioGroup>

            <FileUpload description="PNG, JPG, or PDF" />
          </Form>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Feedback</h2>
          <Alert variant="info">
            <AlertTitle>Heads up</AlertTitle>
            <AlertDescription>
              All feedback components are now available in @zapprex/ui.
            </AlertDescription>
          </Alert>

          <Stack direction="horizontal" gap="md" align="center">
            <Progress value={68} className="max-w-xs" />
            <Spinner />
            <Tooltip content="Trigger a toast notification">
              <Button
                size="sm"
                variant="outline"
                onClick={() =>
                  toast({
                    title: "Notification",
                    description: "Triggered from the playground.",
                  })
                }
              >
                Show Toast
              </Button>
            </Tooltip>
          </Stack>

          <Stack direction="horizontal" gap="sm">
            <Dialog>
              <DialogTrigger className="inline-flex h-10 items-center rounded border border-border px-4 text-sm font-medium hover:bg-muted">
                Open Dialog
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Dialog Preview</DialogTitle>
                  <DialogDescription>
                    Press Escape or click Close to dismiss.
                  </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                  <DialogClose className="inline-flex h-9 items-center rounded bg-primary px-3 text-sm font-medium text-primary-foreground">
                    Close
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>

            <AlertDialog>
              <AlertDialogTrigger className="inline-flex h-10 items-center rounded bg-destructive px-4 text-sm font-medium text-destructive-foreground">
                Delete Item
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Confirm deletion</AlertDialogTitle>
                  <AlertDialogDescription>
                    This action cannot be undone.
                  </AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction>Delete</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </Stack>
        </section>

        <Separator />

        <section className="space-y-4">
          <h2 className="text-lg font-semibold">Navigation</h2>

          <NavigationMenu>
            <NavigationMenuList>
              <NavigationMenuItem>
                <NavigationMenuLink href="#docs" active>
                  Docs
                </NavigationMenuLink>
              </NavigationMenuItem>
              <NavigationMenuItem>
                <NavigationMenuLink href="#components">
                  Components
                </NavigationMenuLink>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink href="#home">Home</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Navigation</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Stack direction="horizontal" gap="md" align="center">
            <Pagination page={page} totalPages={4} onPageChange={setPage} />

            <DropdownMenu>
              <DropdownMenuTrigger className="inline-flex h-9 items-center rounded border border-border px-3 text-sm font-medium hover:bg-muted">
                Menu
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <Button size="sm" variant="outline" onClick={() => setCmdOpen(true)}>
              Command Menu
            </Button>
          </Stack>

          <CommandMenu
            open={cmdOpen}
            onOpenChange={setCmdOpen}
            items={[
              {
                label: "Toggle Theme",
                value: "theme",
                shortcut: "⌘T",
                onSelect: () =>
                  setMode(resolvedMode === "dark" ? "light" : "dark"),
              },
              { label: "View Docs", value: "docs", shortcut: "⌘D" },
            ]}
          />
        </section>

        <Separator />

        <section className="space-y-6">
          <h2 className="text-lg font-semibold">Data Display</h2>

          <Grid columns={2} gap="md">
            <StatCard
              title="Active Users"
              value="12,480"
              trend={{ value: "+8.2%", positive: true }}
              description="vs. previous 30 days"
            />
            <ChartContainer
              title="Storage Usage"
              description="Workspace quota"
            >
              <ProgressBar label="Used" value={64} showValue />
            </ChartContainer>
          </Grid>

          <DataTable
            columns={[
              { key: "name", header: "Component" },
              { key: "category", header: "Category" },
              { key: "status", header: "Status" },
            ]}
            data={[
              { name: "Button", category: "Basic", status: "Ready" },
              { name: "DataTable", category: "Data Display", status: "Ready" },
            ]}
          />

          <Grid columns={2} gap="md">
            <Calendar />
            <Timeline>
              <TimelineItem
                title="Phase 1 Complete"
                timestamp="Done"
                description="Monorepo and tokens initialized."
                active
              />
              <TimelineItem
                title="Phase 2 & 3"
                timestamp="In Progress"
                description="Building core and advanced components."
              />
            </Timeline>
          </Grid>

          <EmptyState
            title="No custom widgets yet"
            description="Add your own widgets or explore the component library."
            action={<Button size="sm">Create Widget</Button>}
          />
        </section>
      </div>
    </main>
  );
}

export default function App() {
  return (
    <ThemeProvider defaultMode="light">
      <ToastProvider>
        <PlaygroundContent />
      </ToastProvider>
    </ThemeProvider>
  );
}
