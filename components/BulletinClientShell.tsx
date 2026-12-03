"use client";

import { BulletinMenu } from "@/components/BulletinMenu";
import { BulletinPreferencesProvider } from "@/components/BulletinPreferences";
import { DotCursor } from "@/components/DotCursor";
import { GridOverlay } from "@/components/GridOverlay";

export function BulletinClientShell({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BulletinPreferencesProvider>
      <DotCursor />
      <GridOverlay />
      <BulletinMenu />
      {children}
    </BulletinPreferencesProvider>
  );
}