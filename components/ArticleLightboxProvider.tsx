"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { ArticleLightbox } from "@/components/ArticleLightbox";
import {
  getBulletinArticle,
  type BulletinArticle,
} from "@/lib/bulletinArticles";

type ArticleLightboxContextValue = {
  openArticle: (id: string) => void;
};

const ArticleLightboxContext = createContext<ArticleLightboxContextValue | null>(
  null,
);

export function useArticleLightbox(): ArticleLightboxContextValue {
  const value = useContext(ArticleLightboxContext);
  if (!value) {
    throw new Error("useArticleLightbox must be used within ArticleLightboxProvider");
  }
  return value;
}

type ArticleLightboxProviderProps = {
  children: ReactNode;
};

export function ArticleLightboxProvider({ children }: ArticleLightboxProviderProps) {
  const [articleId, setArticleId] = useState<string | null>(null);
  const article: BulletinArticle | null = articleId
    ? (getBulletinArticle(articleId) ?? null)
    : null;

  const openArticle = useCallback((id: string) => {
    if (getBulletinArticle(id)) setArticleId(id);
  }, []);

  const value = useMemo(() => ({ openArticle }), [openArticle]);

  return (
    <ArticleLightboxContext.Provider value={value}>
      {children}
      <ArticleLightbox
        open={article !== null}
        onClose={() => setArticleId(null)}
        article={article}
      />
    </ArticleLightboxContext.Provider>
  );
}