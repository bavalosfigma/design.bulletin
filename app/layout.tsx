import type { Metadata } from "next";
import { DevAgentation } from "@/components/DevAgentation";
import { GridOverlay } from "@/components/GridOverlay";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Design Bulletin",
  description: "Design canvas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <GridOverlay />
        <SiteHeader />
        {children}
        <DevAgentation />
      </body>
    </html>
  );
}