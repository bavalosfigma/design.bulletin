import { getArticleRecord, getBulletinArticle } from "@/lib/bulletinArticles";
import type { BulletinSlide } from "@/lib/bulletinSlide";
import {
  DEFAULT_CAPTION,
  type FeedArticleItem,
  type FeedHoverCarouselItem,
  type FeedImageItem,
  type HomeFeedItem,
} from "@/lib/homeFeed";

export type FeedImageSize = "large" | "small";

export type FeedPostType =
  | "gallery"
  | "insight"
  | "talk"
  | "event"
  | "brand"
  | "product";

export type FeedPostLink =
  | { kind: "article"; articleId: string }
  | { kind: "image"; label: string; slides: BulletinSlide[] };

export type FeedPostView = {
  id: string;
  number: string;
  date: string;
  postedBy: string;
  title: string;
  description: string;
  type: FeedPostType;
  link?: FeedPostLink;
  image?:
    | {
        pattern?: false;
        src: string;
        alt: string;
        width: number;
        height: number;
        size: FeedImageSize;
      }
    | {
        pattern: true;
        size: FeedImageSize;
      };
};

const LARGE_IMAGE_IDS = new Set([
  "maker-week",
  "config-card",
  "talk-card",
  "config25-installation",
  "config25-sidewalk",
  "config25-team-group",
]);

const SMALL_IMAGE_IDS = new Set([
  "offsite-card",
  "figma-merch",
  "config-merch",
  "config25-poster-wall",
  "config25-collage",
]);

const ENTRY_DATES: Record<string, string> = {
  "maker-week": "10.24.2025",
  "config-card": "10.18.2025",
  "offsite-card": "10.02.2025",
  "figma-merch": "09.20.2025",
  "config-merch": "09.14.2025",
  "talk-card": "08.28.2025",
  "config25-installation": "08.11.2025",
  "config25-poster-wall": "07.30.2025",
  "config25-sidewalk": "07.22.2025",
  "config25-collage": "06.18.2025",
  "config25-team-group": "06.04.2025",
};

const ENTRY_TYPES: Record<string, FeedPostType> = {
  "maker-week": "event",
  "config-card": "event",
  "offsite-card": "event",
  "figma-merch": "product",
  "config-merch": "product",
  "talk-card": "talk",
  "config25-installation": "gallery",
  "config25-poster-wall": "gallery",
  "config25-sidewalk": "gallery",
  "config25-collage": "gallery",
  "config25-team-group": "gallery",
};

const ARTICLE_TYPES: Record<string, FeedPostType> = {
  "behind-double-click": "insight",
  "config-walkthrough": "insight",
  "plugins-shaders": "product",
  "live-design-brand": "brand",
  "typography-deep-dive": "insight",
};

export function isFeedEntry(
  item: HomeFeedItem,
): item is FeedImageItem | FeedHoverCarouselItem | FeedArticleItem {
  return (
    item.kind === "image" ||
    item.kind === "hoverCarousel" ||
    item.kind === "article"
  );
}

function imageSize(id: string): FeedImageSize {
  if (SMALL_IMAGE_IDS.has(id)) return "small";
  if (LARGE_IMAGE_IDS.has(id)) return "large";
  return "large";
}

function slideImage(slide: BulletinSlide | undefined) {
  if (!slide || slide.media === "video") return undefined;
  return slide;
}

export function toFeedPost(item: HomeFeedItem, index: number): FeedPostView | null {
  if (!isFeedEntry(item)) return null;

  const number = String(index + 1).padStart(3, "0");

  if (item.kind === "article") {
    const record = getArticleRecord(item.articleId);
    const article = record ?? getBulletinArticle(item.articleId);
    if (!article) return null;
    return {
      id: item.id,
      number,
      date: record?.date ?? "10.24.2025",
      postedBy: record?.postedBy ?? article.byline.replace(/^By\s+/i, ""),
      title: article.title,
      description: article.lede,
      type: ARTICLE_TYPES[item.articleId] ?? "insight",
      link: { kind: "article", articleId: item.articleId },
      image: item.imageSize
        ? { pattern: true, size: item.imageSize }
        : undefined,
    };
  }

  const date = ENTRY_DATES[item.id] ?? "10.24.2025";
  const postedBy = item.uploadedBy ?? "Design Bulletin";
  const description =
    item.kind === "image"
      ? (item.caption ?? DEFAULT_CAPTION)
      : item.caption === "double"
        ? `${DEFAULT_CAPTION} ${DEFAULT_CAPTION}`
        : DEFAULT_CAPTION;

  let image: FeedPostView["image"];
  let slides: BulletinSlide[] | undefined;
  const size = imageSize(item.id);

  if (item.kind === "image" && item.patternFill === true && item.imageSize) {
    image = { pattern: true, size: item.imageSize };
  }

  if (item.kind === "image" && item.patternFill !== true) {
    image = {
      src: item.image.src,
      alt: item.image.alt,
      width: item.image.width,
      height: item.image.height,
      size: item.imageSize ?? size,
    };
    slides = [
      {
        src: item.image.src,
        alt: item.image.alt,
        width: item.image.width,
        height: item.image.height,
      },
    ];
  }

  if (item.kind === "hoverCarousel") {
    const slide = slideImage(item.slides.find((entry) => entry.media !== "video"));
    if (slide) {
      image = {
        src: slide.src,
        alt: slide.alt,
        width: slide.width,
        height: slide.height,
        size,
      };
    }
    if (item.slides.length > 0) slides = item.slides;
  }

  return {
    id: item.id,
    number,
    date,
    postedBy,
    title: item.label,
    description,
    type: ENTRY_TYPES[item.id] ?? "gallery",
    link: slides ? { kind: "image", label: item.label, slides } : undefined,
    image,
  };
}
