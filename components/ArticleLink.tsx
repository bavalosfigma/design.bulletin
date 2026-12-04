"use client";

import type { ReactNode } from "react";
import { useArticleLightbox } from "@/components/ArticleLightboxProvider";

type ArticleLinkProps = {
  articleId: string;
  className?: string;
  children: ReactNode;
};

export function ArticleLink({ articleId, className, children }: ArticleLinkProps) {
  const { openArticle } = useArticleLightbox();

  return (
    <a
      className={className}
      data-section-link
      href={`#article-${articleId}`}
      onClick={(event) => {
        event.preventDefault();
        openArticle(articleId);
      }}
    >
      {children}
    </a>
  );
}