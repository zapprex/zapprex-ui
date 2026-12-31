"use client";

import { useState } from "react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
  Container,
  Input,
  Label,
  Stack,
  ThemeProvider,
} from "@zapprex/ui";

export default function HomePage() {
  const [email, setEmail] = useState("");

  return (
    <ThemeProvider defaultMode="light">
      <main className="min-h-screen bg-background py-12 text-foreground">
        <Container size="sm">
          <Card>
            <CardHeader>
              <Stack direction="horizontal" align="center" justify="between">
                <CardTitle>Zapprex UI + Next.js</CardTitle>
                <Badge>App Router</Badge>
              </Stack>
              <CardDescription>
                Starter integration with Next.js and @zapprex/ui.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Stack gap="sm">
                <Label htmlFor="next-email">Email</Label>
                <Input
                  id="next-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />
              </Stack>
            </CardContent>
            <CardFooter>
              <Button>Continue</Button>
            </CardFooter>
          </Card>
        </Container>
      </main>
    </ThemeProvider>
  );
}
