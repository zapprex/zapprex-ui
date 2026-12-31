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

export default function App() {
  const [name, setName] = useState("");

  return (
    <ThemeProvider defaultMode="light">
      <main className="min-h-screen bg-background py-12 text-foreground">
        <Container size="sm">
          <Card>
            <CardHeader>
              <Stack direction="horizontal" align="center" justify="between">
                <CardTitle>Zapprex UI + Vite</CardTitle>
                <Badge>Starter</Badge>
              </Stack>
              <CardDescription>
                Quick integration example using Vite and React.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Stack gap="sm">
                <Label htmlFor="starter-name">Your Name</Label>
                <Input
                  id="starter-name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter your name"
                />
              </Stack>
            </CardContent>
            <CardFooter>
              <Button onClick={() => alert(`Hello, ${name || "Developer"}!`)}>
                Get Started
              </Button>
            </CardFooter>
          </Card>
        </Container>
      </main>
    </ThemeProvider>
  );
}
