import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Zapprex UI + Next.js Example",
  description: "Next.js App Router starter using @zapprex/ui",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
