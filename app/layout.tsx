import type { Metadata } from "next";
import { BasePathFontFaces } from "@/components/BasePathFontFaces";
import { DotCursor } from "@/components/DotCursor";
import { DevAgentation } from "@/components/DevAgentation";
import { GridOverlay } from "@/components/GridOverlay";
import { SiteHeader } from "@/components/SiteHeader";
import "./globals.css";

export const metadata: Metadata = {
  title: "Figma Design Dept.",
  description: "Design canvas",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <BasePathFontFaces />
      </head>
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