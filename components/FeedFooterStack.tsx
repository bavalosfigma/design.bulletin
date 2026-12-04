"use client";

import type { ReactNode } from "react";
import homeStyles from "./HomeBody.module.css";

export function FeedFooterStack({ children }: { children: ReactNode }) {
  return <div className={homeStyles.feedFooterStack}>{children}</div>;
}