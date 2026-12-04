"use client";

import { ArticleCornerVideo } from "@/components/ArticleCornerVideo";
import { LightboxShell } from "@/components/LightboxShell";
import { RandomNailText } from "@/components/RandomNailText";
import type { BulletinArticle } from "@/lib/bulletinArticles";
import articleStyles from "./ArticleLightbox.module.css";
import styles from "./ImageLightbox.module.css";

type ArticleLightboxProps = {
  open: boolean;
  onClose: () => void;
  article: BulletinArticle | null;
};

export function ArticleLightbox({
  open,
  onClose,
  article,
}: ArticleLightboxProps) {
  if (!open || !article) return null;

  return (
    <LightboxShell open onClose={onClose} ariaLabel={article.title}>
      <div className={styles.lightboxPage}>
        <article className={articleStyles.content}>
          <div className={articleStyles.category}>
            <span
              className={articleStyles.categoryDot}
              style={{ background: article.categoryColor }}
              aria-hidden
            />
            <span className={articleStyles.categoryText}>{article.category}</span>
          </div>
          <h1 className={articleStyles.title}>
            <RandomNailText
              text={article.title}
              animate={false}
              inline
              interactive={false}
            />
          </h1>
          <p className={articleStyles.byline}>{article.byline}</p>
          <p className={articleStyles.lede}>{article.lede}</p>
          <div className={articleStyles.body}>
            {article.blocks.map((block, index) => {
              if (block.type === "paragraph") {
                return (
                  <p key={index} className={articleStyles.paragraph}>
                    {block.text}
                  </p>
                );
              }

              const variant = block.variant ?? "wide";
              return (
                <figure key={index} className={articleStyles.figure}>
                  <div
                    className={[
                      styles.checkerSurface,
                      articleStyles.figureSurface,
                      variant === "square" && articleStyles.figureSquare,
                      variant === "tall" && articleStyles.figureTall,
                      variant === "wide" && articleStyles.figureWide,
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    role="img"
                    aria-label={block.caption ?? "Image placeholder"}
                  />
                  {block.caption ? (
                    <figcaption className={articleStyles.figureCaption}>
                      {block.caption}
                    </figcaption>
                  ) : null}
                </figure>
              );
            })}
          </div>
        </article>
      </div>
      <ArticleCornerVideo />
    </LightboxShell>
  );
}
