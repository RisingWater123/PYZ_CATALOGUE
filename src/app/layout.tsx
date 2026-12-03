import type { Metadata } from "next";
import { getPublicEnvironment } from "@/lib/env";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "PYZ Enterprises | Communications Catalogue",
    template: "%s | PYZ Enterprises",
  },
  description: "PYZ Enterprises communications product catalogue.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  getPublicEnvironment();
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
