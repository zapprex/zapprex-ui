import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { axe } from "vitest-axe";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Alert,
  AlertDescription,
  AlertTitle,
  Badge,
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  Checkbox,
  DataTable,
  Input,
  Label,
  Progress,
  Switch,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "./index";

describe("Accessibility (axe-core)", () => {
  it("has no accessibility violations across core UI components", async () => {
    const { container } = render(
      <main>
        <Button>Save</Button>
        <Badge>Active</Badge>

        <div>
          <Label htmlFor="a11y-email">Email</Label>
          <Input id="a11y-email" placeholder="you@example.com" />
        </div>

        <Checkbox label="Accept terms" />
        <Switch aria-label="Enable notifications" />

        <Card>
          <CardHeader>
            <CardTitle>Summary</CardTitle>
            <CardDescription>Overview card</CardDescription>
          </CardHeader>
          <CardContent>Details</CardContent>
        </Card>

        <Alert>
          <AlertTitle>Notice</AlertTitle>
          <AlertDescription>All systems operational.</AlertDescription>
        </Alert>

        <Progress aria-label="Upload progress" value={50} />

        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbLink href="/">Home</BreadcrumbLink>
            </BreadcrumbItem>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              <BreadcrumbPage>Settings</BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb>

        <Tabs defaultValue="one">
          <TabsList>
            <TabsTrigger value="one">Tab One</TabsTrigger>
            <TabsTrigger value="two">Tab Two</TabsTrigger>
          </TabsList>
          <TabsContent value="one">Panel One</TabsContent>
          <TabsContent value="two">Panel Two</TabsContent>
        </Tabs>

        <Accordion type="single" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>Question 1</AccordionTrigger>
            <AccordionContent>Answer 1</AccordionContent>
          </AccordionItem>
        </Accordion>

        <DataTable
          columns={[{ key: "name", header: "Name" }]}
          data={[{ name: "Zapprex UI" }]}
        />
      </main>
    );

    const results = await axe(container);
    expect(results.violations).toEqual([]);
  });
});
