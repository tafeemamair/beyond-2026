import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Beyond 2026 — A developer's year in review",
  description: "An evidence-linked archive of the projects and engineering milestones that shaped Aisan Tafeem Amair's 2026.",
};

export default function RootLayout({children}: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
