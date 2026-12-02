import type { Metadata } from "next";
import { GridOverlay } from "@/components/GridOverlay";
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
        {children}
      </body>
    </html>
  );
}