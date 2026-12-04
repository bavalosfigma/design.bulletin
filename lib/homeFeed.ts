import type { BulletinAccentColor } from "@/components/BulletinImageHeader";
import type { FeedMediaAspectRatio } from "@/lib/feedImageMedia";
import { getLiveGeneratedArticleId } from "@/lib/bulletinArticles";
import type { BulletinSlide } from "@/lib/bulletinSlide";

export const DEFAULT_CAPTION =
  "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit.";

export type FeedArtVariant =
  | "green"
  | "purple"
  | "gold"
  | "greenNeon"
  | "purpleDots";

export type ArticleAlign = "left" | "right" | "center";

type FeedItemBase = {
  id: string;
  columnSpan: number;
};

export type FeedHoverCarouselItem = FeedItemBase & {
  kind: "hoverCarousel";
  visualClass: string;
  label: string;
  accent: BulletinAccentColor;
  slides: BulletinSlide[];
  caption: "default" | "double";
  uploadedBy?: string;
  stageClassName?: string;
  viewportClassName?: string;
  icon?: { src: string; width: number; height: number };
};

type FeedImageItemShared = FeedItemBase & {
  kind: "image";
  visualClass: string;
  label: string;
  accent: BulletinAccentColor;
  imageSize?: "large" | "small";
  figureClassName?: string;
  caption?: string;
  uploadedBy?: string;
  mediaAspectRatio?: FeedMediaAspectRatio;
  action?: { href: string; label: string };
};

export type FeedImageItem = FeedImageItemShared &
  (
    | {
        patternFill: true;
        image?: never;
      }
    | {
        patternFill?: false;
        image: {
          src: string;
          alt: string;
          width: number;
          height: number;
          imageClassName?: string;
        };
      }
  );

export type FeedArtItem = FeedItemBase & {
  kind: "art";
  visualClass: string;
  variant?: FeedArtVariant;
  /** Auto interstitial tiles — `public/videos/webm/` (`lib/webmFeedGraphics.ts`). */
  webmSrc?: string;
};

export type FeedArticleItem = FeedItemBase & {
  kind: "article";
  articleId: string;
  align: ArticleAlign;
  sectionClass: string;
  headingLevel: "h1" | "h2";
  imageSize?: "large" | "small";
};

export type FeedLoadMoreItem = FeedItemBase & {
  kind: "loadMore";
};

export type FeedGridPlaceholderItem = FeedItemBase & {
  kind: "gridPlaceholder";
  visualClass?: string;
};

export type HomeFeedItem =
  | FeedHoverCarouselItem
  | FeedImageItem
  | FeedArtItem
  | FeedArticleItem
  | FeedLoadMoreItem
  | FeedGridPlaceholderItem;

export const LIVE_IMAGE_ID = "live-image";

/** Articles span 6 of 12 columns. */
export const ARTICLE_COLUMN_SPAN = 6;

export const LIVE_ARTICLE_ITEM: FeedArticleItem = {
  id: "live-skateboards-article-band",
  kind: "article",
  columnSpan: ARTICLE_COLUMN_SPAN,
  articleId: getLiveGeneratedArticleId(1),
  align: "center",
  sectionClass: "behindSection",
  headingLevel: "h2",
};

const LIVE_IMAGE_TEMPLATE = {
  kind: "image" as const,
  columnSpan: 3,
  visualClass: "livePatternImage",
  label: "Community",
  accent: "hotRed" as const,
  patternFill: true as const,
  figureClassName: "livePatternFigure",
  caption: DEFAULT_CAPTION,
};

/** Demo keys `2` / `3` — community image card with checkerboard fill (3:4), no photo. */
function randomImageSize(): "large" | "small" | undefined {
  const roll = Math.random();
  if (roll < 1 / 3) return "small";
  if (roll < 2 / 3) return "large";
  return undefined;
}

export function createLivePinkItem(sequence: number): FeedImageItem {
  return {
    ...LIVE_IMAGE_TEMPLATE,
    id: `${LIVE_IMAGE_ID}-${sequence}`,
    imageSize: randomImageSize(),
  };
}

export function createLiveArticleItem(sequence: number): FeedArticleItem {
  return {
    ...LIVE_ARTICLE_ITEM,
    id: `live-design-article-band-${sequence}`,
    articleId: getLiveGeneratedArticleId(sequence),
    columnSpan: ARTICLE_COLUMN_SPAN,
    imageSize: randomImageSize(),
  };
}

export const INITIAL_FEED_ITEMS: HomeFeedItem[] = [
  {
    id: "maker-week",
    kind: "hoverCarousel",
    columnSpan: 2,
    visualClass: "makerWeek",
    label: "Maker Week",
    accent: "neonGreen",
    uploadedBy: "Taryn",
    slides: [
      {
        src: "/images/maker-week.png",
        alt: "Maker Week playbook cover",
        width: 886,
        height: 1014,
      },
      {
        src: "/images/maker-week-carousel-3.jpg",
        alt: "Handmade crochet heart keychain on lavender",
        width: 768,
        height: 1024,
      },
      {
        src: "/images/maker-week-carousel-4.jpg",
        alt: "Team celebrating Maker Week in the office",
        width: 1024,
        height: 576,
      },
    ],
    caption: "default",
  },
  {
    id: "green-art",
    kind: "art",
    columnSpan: 3,
    visualClass: "greenArt",
    variant: "green",
  },
  {
    id: "config-card",
    kind: "hoverCarousel",
    columnSpan: 3,
    visualClass: "configCard",
    label: "Config",
    accent: "periwinkle",
    stageClassName: "configCarouselStage",
    slides: [
      {
        src: "/images/config-photo.png",
        alt: "Curved blue structure at Config",
        width: 1100,
        height: 1400,
      },
      {
        src: "/images/config25-poster-wall.jpg",
        alt: "Config poster wall installation in a gallery",
        width: 804,
        height: 1024,
      },
      {
        src: "/images/config25-inflatables.jpg",
        alt: "Colorful inflatable sculptures suspended indoors at Config",
        width: 1024,
        height: 1024,
      },
      {
        media: "video",
        src: "/videos/config25-maria-chimishkyan-8.mp4",
        alt: "Behind-the-scenes animation of Config design and installation",
        width: 1100,
        height: 1400,
        poster: "/images/config25-building-mural.jpg",
      },
    ],
    caption: "default",
  },
  {
    id: "offsite-card",
    kind: "hoverCarousel",
    columnSpan: 3,
    visualClass: "offsiteCard",
    label: "Team offsite",
    accent: "orange",
    stageClassName: "offsiteStage",
    viewportClassName: "offsiteFigure",
    icon: {
      src: "/images/team-offsite-icon.svg",
      width: 10,
      height: 10,
    },
    slides: [
      {
        src: "/images/team-offsite.png",
        alt: "Team working together outdoors",
        width: 221,
        height: 315,
      },
      {
        src: "/images/team-offsite-r0001761.jpg",
        alt: "Team gathered outside during the offsite",
        width: 4096,
        height: 2731,
      },
      {
        src: "/images/team-offsite-r0001627.jpg",
        alt: "Team portrait at the offsite",
        width: 2731,
        height: 4096,
      },
      {
        src: "/images/team-offsite-14.png",
        alt: "Offsite moment with the team outdoors",
        width: 1512,
        height: 2016,
      },
      {
        src: "/images/team-offsite-09.png",
        alt: "Team collaborating during the offsite",
        width: 1512,
        height: 2016,
      },
      {
        src: "/images/team-offsite-13.png",
        alt: "Team activity at the offsite",
        width: 1512,
        height: 2016,
      },
      {
        src: "/images/team-offsite-15.png",
        alt: "Team offsite candid portrait",
        width: 2731,
        height: 4096,
      },
      {
        src: "/images/team-offsite-16.png",
        alt: "Wide shot of the team at the offsite",
        width: 4096,
        height: 2731,
      },
    ],
    caption: "double",
  },
  {
    id: "behind-double-click",
    kind: "article",
    columnSpan: ARTICLE_COLUMN_SPAN,
    articleId: "behind-double-click",
    align: "center",
    sectionClass: "behindSection",
    headingLevel: "h1",
  },
  {
    id: "purple-art",
    kind: "art",
    columnSpan: 3,
    visualClass: "purpleArt",
    variant: "purpleDots",
  },
  {
    id: "figma-merch",
    kind: "image",
    columnSpan: 3,
    visualClass: "figmaMerch",
    label: "Figma merch",
    accent: "neonGreen",
    figureClassName: "merchFigure",
    image: {
      src: "/images/figma-merch.png",
      alt: "Painting the Figma merch mural",
      width: 458,
      height: 458,
      imageClassName: "merchImage",
    },
  },
  {
    id: "config-merch",
    kind: "image",
    columnSpan: 2,
    visualClass: "configMerch",
    label: "Config merch",
    accent: "periwinkle",
    figureClassName: "configMerchFigure",
    image: {
      src: "/images/config-merch.png",
      alt: "Config branded hat",
      width: 216,
      height: 216,
      imageClassName: "configMerchImage",
    },
  },
  {
    id: "hat-column-dots",
    kind: "art",
    columnSpan: 1,
    visualClass: "hatColumnDots",
    variant: "gold",
  },
  {
    id: "config-walkthrough",
    kind: "article",
    columnSpan: ARTICLE_COLUMN_SPAN,
    articleId: "config-walkthrough",
    align: "center",
    sectionClass: "walkthroughSection",
    headingLevel: "h2",
  },
  {
    id: "talk-card",
    kind: "image",
    columnSpan: 3,
    visualClass: "talkCard",
    label: "Talk",
    accent: "gold",
    figureClassName: "config25Figure",
    image: {
      src: "/images/talk-stage.png",
      alt: 'Speaker on stage below “What are we actually doing?”',
      width: 3034,
      height: 1680,
      imageClassName: "talkPhoto",
    },
    uploadedBy: "Jake",
    caption:
      "Clarity at the front of a process makes agentic workflows successful, and design context can help you use AI with intentionality. In this talk we'll dive into how Figma's entire platform can be leveraged to work with agents efficiently.",
    action: { href: "#", label: "View the talk" },
  },
  {
    id: "config25-installation",
    kind: "image",
    columnSpan: 2,
    visualClass: "config25Installation",
    label: "Config",
    accent: "ice",
    figureClassName: "config25Figure",
    image: {
      src: "/images/config25-installation.jpg",
      alt: "Colorful modular panels installation at Config",
      width: 1024,
      height: 693,
      imageClassName: "config25InstallationPhoto",
    },
  },
  {
    id: "config25-poster-wall",
    kind: "image",
    columnSpan: 2,
    visualClass: "config25PosterWall",
    label: "Config",
    accent: "orange",
    figureClassName: "config25Figure",
    image: {
      src: "/images/config25-playbook-cover.jpg",
      alt: "Posting Figma playbook art on a construction wall",
      width: 1500,
      height: 2000,
      imageClassName: "config25PosterPhoto",
    },
  },
  {
    id: "row5-team-dots",
    kind: "art",
    columnSpan: 3,
    visualClass: "row5TeamDots",
    variant: "purple",
  },
  {
    id: "config25-sidewalk",
    kind: "image",
    columnSpan: 3,
    visualClass: "config25Sidewalk",
    label: "Config",
    accent: "yellow",
    figureClassName: "config25Figure",
    image: {
      src: "/images/config25-sidewalk-selfie.png",
      alt: "Team sidewalk selfie at Config",
      width: 2000,
      height: 1500,
      imageClassName: "config25SidewalkPhoto",
    },
  },
  {
    id: "plugins-shaders",
    kind: "article",
    columnSpan: ARTICLE_COLUMN_SPAN,
    articleId: "plugins-shaders",
    align: "center",
    sectionClass: "pluginsSection",
    headingLevel: "h2",
  },
  {
    id: "config25-collage",
    kind: "image",
    columnSpan: 3,
    visualClass: "config25Collage",
    label: "Config",
    accent: "periwinkle",
    figureClassName: "config25Figure",
    image: {
      src: "/images/config25-collage.jpg",
      alt: "Collage of playful Figma characters, doodles, and lettering",
      width: 1080,
      height: 1080,
      imageClassName: "config25CollagePhoto",
    },
  },
  {
    id: "row8-green-dots",
    kind: "art",
    columnSpan: 2,
    visualClass: "row8GreenDots",
    variant: "greenNeon",
  },
  {
    id: "config25-team-group",
    kind: "image",
    columnSpan: 3,
    visualClass: "config25TeamGroup",
    label: "Config",
    accent: "neonGreen",
    figureClassName: "config25Figure",
    image: {
      src: "/images/config25-team-group.jpg",
      alt: "Design team group photo in the office",
      width: 4096,
      height: 2731,
      imageClassName: "config25TeamGroupPhoto",
    },
  },
  {
    id: "load-more",
    kind: "loadMore",
    columnSpan: 12,
  },
];

export function feedItemsForPacking(items: HomeFeedItem[]): {
  id: string;
  columnSpan: number;
}[] {
  return items.map((item) => ({ id: item.id, columnSpan: item.columnSpan }));
}

export function isImageLikeFeedItem(item: HomeFeedItem): boolean {
  return item.kind === "image" || item.kind === "hoverCarousel";
}

/** Image + carousel cards on the canvas, in editorial order (used to refresh backward from the last). */
export const CANVAS_IMAGE_CATALOG: HomeFeedItem[] = INITIAL_FEED_ITEMS.filter(
  isImageLikeFeedItem,
);
