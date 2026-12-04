"use client";

import type { ReactNode } from "react";
import homeStyles from "./HomeBody.module.css";

export function FeedFooterStack({
  children,
  creditsOpen = false,
}: {
  children: ReactNode;
  creditsOpen?: boolean;
}) {
  return (
    <div
      className={
        creditsOpen
          ? `${homeStyles.feedFooterStack} ${homeStyles.feedFooterStackCreditsOpen}`
          : homeStyles.feedFooterStack
      }
    >
      {children}
    </div>
  );
}