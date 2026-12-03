import type { Metadata } from "next";
import { BasePathFontFaces } from "@/components/BasePathFontFaces";
import { BulletinClientShell } from "@/components/BulletinClientShell";
import { DevAgentation } from "@/components/DevAgentation";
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
        <BulletinClientShell>
          <SiteHeader />
          {children}
          <DevAgentation />
        </BulletinClientShell>
      </body>
    </html>
  );
}