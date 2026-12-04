import { ArticleLink } from "@/components/ArticleLink";
import { RandomNailText } from "@/components/RandomNailText";
import { getBulletinArticle } from "@/lib/bulletinArticles";
import type { ArticleAlign } from "@/lib/homeFeed";
import homeStyles from "./HomeBody.module.css";

type FeedArticleBandProps = {
  articleId: string;
  align: ArticleAlign;
  headingLevel: "h1" | "h2";
};

export function FeedArticleBand({
  articleId,
  align,
  headingLevel,
}: FeedArticleBandProps) {
  const article = getBulletinArticle(articleId);
  if (!article) return null;

  const Heading = headingLevel;

  return (
    <section
      className={homeStyles.inlineArticleSection}
      data-section-block
      data-article-align={align}
    >
      <div className={homeStyles.sectionLabel} data-image-category>
        <span
          className={homeStyles.sectionDot}
          style={{ background: article.categoryColor }}
        />
        <span className={homeStyles.sectionLabelText}>{article.category}</span>
      </div>
      <Heading className={homeStyles.displayTitleHeading}>
        <ArticleLink articleId={articleId} className={homeStyles.displayTitle}>
          <RandomNailText text={article.title} animate={false} inline />
        </ArticleLink>
      </Heading>
      <p className={homeStyles.sectionByline}>{article.byline}</p>
    </section>
  );
}