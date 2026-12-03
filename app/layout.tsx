import type { Metadata } from "next";
import { DotCursor } from "@/components/DotCursor";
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
        <DotCursor />
        <GridOverlay />
        <SiteHeader />
        {children}
        <DevAgentation />
      </body>
    </html>
  );
}