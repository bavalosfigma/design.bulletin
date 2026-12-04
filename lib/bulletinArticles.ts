export type ArticleFigureVariant = "wide" | "square" | "tall";

export type ArticleBlock =
  | { type: "paragraph"; text: string }
  | {
      type: "figure";
      variant?: ArticleFigureVariant;
      caption?: string;
    };

export type BulletinArticle = {
  id: string;
  category: string;
  categoryColor: string;
  title: string;
  byline: string;
  lede: string;
  blocks: ArticleBlock[];
};

function p(text: string): ArticleBlock {
  return { type: "paragraph", text };
}

function fig(
  variant: ArticleFigureVariant = "wide",
  caption?: string,
): ArticleBlock {
  return { type: "figure", variant, caption };
}

export const bulletinArticles: Record<string, BulletinArticle> = {
  "behind-double-click": {
    id: "behind-double-click",
    category: "Behind the scenes",
    categoryColor: "var(--orange)",
    title: "Behind the double click rate",
    byline: "By Billy Sweeney",
    lede:
      "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit amet consectetur elit—this dummy piece walks through the story in long form.",
    blocks: [
      p(
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam. Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non numquam eius modi tempora incidunt ut labore et dolore magnam aliquam quaerat voluptatem.",
      ),
      p(
        "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam, nisi ut aliquid ex ea commodi consequatur. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur, vel illum qui dolorem eum fugiat quo voluptas nulla pariatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga.",
      ),
      fig("wide", "Fig. 1 — Hero frame placeholder"),
      p(
        "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est, omnis dolor repellendus. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
      ),
      p(
        "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum—read as one continuous thread of decisions, metrics, and hallway conversations rather than isolated pull quotes.",
      ),
      fig("tall", "Fig. 2 — Detail crop placeholder"),
      p(
        "Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec ullamcorper nulla non metus auctor fringilla. Maecenas sed diam eget risus varius blandit sit amet non magna, and the same rhythm holds whether you are tuning a funnel chart or arguing about a single pixel in a promo tile.",
      ),
      fig("square"),
      p(
        "Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Curabitur blandit tempus porttitor; the double-click story ends where measurement meets judgment, not where the dashboard says you are done.",
      ),
      fig("wide", "Fig. 3 — Spread placeholder"),
    ],
  },
  "config-walkthrough": {
    id: "config-walkthrough",
    category: "Walkthrough",
    categoryColor: "var(--hot-red)",
    title: "How Config gets designed start to finish",
    byline: "By Maria Chimishkyan",
    lede:
      "From earliest sketches to the built environment on the floor, Config is a single thread of decisions—some invisible, all intentional. Placeholder copy fills the scroll.",
    blocks: [
      p(
        "Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec ullamcorper nulla non metus auctor fringilla—every year the brief looks familiar until you realize the constraint that actually matters moved somewhere else entirely.",
      ),
      fig("wide", "Fig. 1 — Site plan placeholder"),
      p(
        "Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Etiam porta sem malesuada magna mollis euismod, and that is the walkthrough in miniature: material, motion, signage, and the last-mile details that only show up when something is three-dimensional.",
      ),
      fig("tall", "Fig. 2 — Material study placeholder"),
      p(
        "Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Maecenas faucibus mollis interdum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Etiam porta sem malesuada magna mollis euismod—not a mood board floating in space, but a sequence you can walk and revise.",
      ),
      fig("wide"),
      fig("square", "Fig. 3 — Swatch grid placeholder"),
      p(
        "Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Sed posuere consectetur est at lobortis. Donec sed odio dui. Maecenas sed diam eget risus varius blandit sit amet non magna. Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua; Config finishes when the environment reads as inevitable, not when the slides are approved.",
      ),
      fig("tall", "Fig. 4 — Install moment placeholder"),
    ],
  },
  "plugins-shaders": {
    id: "plugins-shaders",
    category: "Behind the scenes",
    categoryColor: "var(--orange)",
    title: "Creating plugins and shaders",
    byline: "By Rogie King",
    lede:
      "Generative fills started as experiments in motion and landed as tools anyone can remix—dummy paragraphs and texture blocks stand in for the real essay.",
    blocks: [
      p(
        "Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo—the shader work and the plugin UI share one problem, which is how to keep happy accidents without losing the guardrails that make a feature shippable.",
      ),
      fig("square", "Fig. 1 — Shader preview placeholder"),
      p(
        "Etiam porta sem malesuada magna mollis euismod. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Cras mattis consectetur purus sit amet fermentum. Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit amet consectetur adipiscing elit; prototypes that loop beautifully in a demo and fall apart when someone changes the seed or the fill mode.",
      ),
      fig("wide", "Fig. 2 — Timeline still placeholder"),
      p(
        "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec sed odio dui. Sed posuere consectetur est at lobortis. Maecenas sed diam eget risus varius blandit sit amet non magna. Nullam id dolor id nibh ultricies vehicula ut id elit. Integer posuere erat a ante venenatis dapibus posuere velit aliquet—a pipeline from playground to property panel, with names, defaults, and fallbacks spelled out so another designer can pick it up midstream.",
      ),
      fig("tall"),
      p(
        "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Donec ullamcorper nulla non metus auctor fringilla. Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae. The generative story is dense because engineering, motion, and editorial judgment sit in the same paragraph of the schedule.",
      ),
      fig("wide", "Fig. 3 — Plugin UI placeholder"),
      fig("square", "Fig. 4 — Output frame placeholder"),
    ],
  },
  "live-design-scroll": {
    id: "live-design-scroll",
    category: "Essay",
    categoryColor: "var(--hot-red)",
    title: "Designing for the long scroll",
    byline: "By Design Bulletin",
    lede:
      "Feed layouts ask readers to commit before they understand the story—placeholder copy on rhythm, pacing, and the moment a band earns another swipe.",
    blocks: [
      p(
        "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua—the scroll is a contract: each band promises the next one will be worth the descent.",
      ),
      fig("tall", "Fig. 1 — Vertical rhythm study"),
      p(
        "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum—density and breathing room are the same design problem in editorial and product.",
      ),
      fig("wide"),
      p(
        "Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus. Aenean lacinia bibendum nulla sed consectetur.",
      ),
    ],
  },
  "live-design-grid": {
    id: "live-design-grid",
    category: "Deep dive",
    categoryColor: "var(--periwinkle)",
    title: "When the grid breaks on purpose",
    byline: "By Design Bulletin",
    lede:
      "Twelve columns are a fiction until something needs to shout—a live-feed placeholder on span, overlap, and controlled misalignment.",
    blocks: [
      p(
        "Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit—breaking the grid only works when everyone agrees which rule you are breaking and why.",
      ),
      fig("wide", "Fig. 1 — Column span diagram"),
      p(
        "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Donec sed odio dui. Sed posuere consectetur est at lobortis—the best feed moments look accidental and are anything but.",
      ),
      fig("square", "Fig. 2 — Band overlap"),
    ],
  },
  "live-design-critique": {
    id: "live-design-critique",
    category: "Practice",
    categoryColor: "var(--orange)",
    title: "Critique as a craft",
    byline: "By Design Bulletin",
    lede:
      "Good feedback names the audience, the constraint, and the trade—not taste alone. Placeholder essay for the live feed.",
    blocks: [
      p(
        "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Etiam porta sem malesuada magna mollis euismod. Duis mollis, est non commodo luctus—a critique that ends at 'I don't like it' leaves the work exactly where it started.",
      ),
      fig("tall", "Fig. 1 — Review notes placeholder"),
      p(
        "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Cum sociis natoque penatibus et magnis dis parturient montes—the craft is in the question you ask before you redraw the frame.",
      ),
    ],
  },
  "live-design-tokens": {
    id: "live-design-tokens",
    category: "Systems",
    categoryColor: "var(--neon-green)",
    title: "Tokens before pixels",
    byline: "By Design Bulletin",
    lede:
      "Color, type, and spacing names travel farther than any one screen—dummy paragraphs on naming, defaults, and the politics of 'close enough.'",
    blocks: [
      p(
        "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur—tokens are vocabulary for a team that will ship while you are on vacation.",
      ),
      fig("square", "Fig. 1 — Token sheet placeholder"),
      fig("wide"),
      p(
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti. Pixels argue; tokens negotiate.",
      ),
    ],
  },
  "live-design-motion": {
    id: "live-design-motion",
    category: "Motion",
    categoryColor: "var(--hot-red)",
    title: "Making motion feel inevitable",
    byline: "By Design Bulletin",
    lede:
      "Easing curves and duration are editorial choices in disguise—placeholder copy for the live-feed motion band.",
    blocks: [
      p(
        "Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum—incoming content should feel like it was always about to land there.",
      ),
      fig("wide", "Fig. 1 — Choreography sketch"),
      p(
        "Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo—motion that apologizes for itself is motion you can cut.",
      ),
      fig("tall"),
    ],
  },
  "live-design-empty-states": {
    id: "live-design-empty-states",
    category: "Patterns",
    categoryColor: "var(--periwinkle)",
    title: "Empty states that welcome you in",
    byline: "By Design Bulletin",
    lede:
      "The first screen without data is still a designed moment—live-feed filler on tone, affordance, and honest next steps.",
    blocks: [
      p(
        "Lorem ipsum dolor sit amet consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. An empty state is not a dead end; it is the tutorial you refuse to ship as a modal.",
      ),
      fig("square", "Fig. 1 — Zero-data frame"),
      p(
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Welcome beats warn; invite beats instruct.",
      ),
    ],
  },
  "live-design-hallway": {
    id: "live-design-hallway",
    category: "Essay",
    categoryColor: "var(--orange)",
    title: "The hallway test for UI",
    byline: "By Design Bulletin",
    lede:
      "If you cannot explain the flow while walking, the layout is not ready—placeholder walkthrough for generated feed articles.",
    blocks: [
      p(
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium. The hallway test strips away tooltips and asks whether the hierarchy still reads at arm's length.",
      ),
      fig("tall", "Fig. 1 — Flow thumbnail"),
      fig("wide", "Fig. 2 — Annotated screen"),
    ],
  },
  "live-design-brand": {
    id: "live-design-brand",
    category: "Identity",
    categoryColor: "var(--hot-red)",
    title: "Brand without the hero image",
    byline: "By Design Bulletin",
    lede:
      "Recognition lives in spacing, type, and corner radius—not only in photography. Dummy essay for the live article queue.",
    blocks: [
      p(
        "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Brand on a bulletin board is the sum of small repeats: dot, label, nail type, band height.",
      ),
      fig("wide"),
      p(
        "Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit—consistency is a design deliverable.",
      ),
    ],
  },
  "typography-deep-dive": {
    id: "typography-deep-dive",
    category: "Deep dive",
    categoryColor: "var(--periwinkle)",
    title: "The curious case of typography in Figma",
    byline: "By Rasmus Anderson",
    lede:
      "Variable fonts, branding scales, and editor defaults pull in different directions—this placeholder essay stretches down the page with texture figures.",
    blocks: [
      p(
        "Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Integer posuere erat a ante venenatis dapibus posuere velit aliquet—type in the product is never only a font picker; it is autosize, branding, i18n, and the hundred small places text inherits a size you did not consciously set.",
      ),
      fig("wide", "Fig. 1 — Type scale placeholder"),
      p(
        "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Donec sed odio dui. Sed posuere consectetur est at lobortis. Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh. Lorem ipsum dolor sit amet consectetur adipiscing elit—the curious case is that every team wants consistency until they need an exception that ships on a Tuesday.",
      ),
      fig("tall", "Fig. 2 — Specimen placeholder"),
      p(
        "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Etiam porta sem malesuada magna mollis euismod. Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Cras mattis consectetur purus sit amet fermentum. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus—read as a single argument about rhythm, not a stack of definitions.",
      ),
      fig("square"),
      fig("wide", "Fig. 3 — Comparison placeholder"),
      p(
        "Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam. Quis autem vel eum iure reprehenderit qui in ea voluptate velit esse quam nihil molestiae consequatur. At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti. Typography deep dives stay dense when you keep naming the tradeoffs instead of stopping at the specimen sheet.",
      ),
      fig("tall", "Fig. 4 — Detail placeholder"),
    ],
  },
};

/** Rotated when demo keys `5`–`6` inject a new article band into the feed. */
export const LIVE_GENERATED_ARTICLE_IDS = [
  "live-design-scroll",
  "live-design-grid",
  "live-design-critique",
  "live-design-tokens",
  "live-design-motion",
  "live-design-empty-states",
  "live-design-hallway",
  "live-design-brand",
] as const;

export function getLiveGeneratedArticleId(sequence: number): string {
  const index = Math.max(0, sequence - 1) % LIVE_GENERATED_ARTICLE_IDS.length;
  return LIVE_GENERATED_ARTICLE_IDS[index]!;
}

const articleRecords: Record<string, { date: string; tags: string[] }> = {
  "behind-double-click": {
    date: "10.24.2025",
    tags: ["Metrics", "Editorial", "Product", "Funnels", "Research", "Bulletin"],
  },
  "config-walkthrough": {
    date: "09.12.2025",
    tags: ["Config", "Space", "Install", "Signage", "Material", "Event"],
  },
  "plugins-shaders": {
    date: "08.03.2025",
    tags: ["Plugins", "Shaders", "Motion", "Tools", "Generative", "Make"],
  },
  "live-design-scroll": {
    date: "07.18.2025",
    tags: ["Feed", "Rhythm", "Scroll", "Editorial", "Pacing", "Bands"],
  },
  "live-design-grid": {
    date: "06.02.2025",
    tags: ["Grid", "Columns", "Span", "Layout", "Type", "System"],
  },
  "live-design-critique": {
    date: "05.21.2025",
    tags: ["Critique", "Practice", "Feedback", "Craft", "Review", "Team"],
  },
  "live-design-tokens": {
    date: "04.09.2025",
    tags: ["Tokens", "Color", "Spacing", "Type", "Systems", "Defaults"],
  },
  "live-design-motion": {
    date: "03.14.2025",
    tags: ["Motion", "Easing", "Duration", "Choreography", "UI", "Time"],
  },
  "live-design-empty-states": {
    date: "02.28.2025",
    tags: ["Patterns", "Empty", "Onboarding", "Tone", "UI", "Copy"],
  },
  "live-design-hallway": {
    date: "01.16.2025",
    tags: ["Flow", "Hierarchy", "Walkthrough", "UI", "Review", "Clarity"],
  },
  "live-design-brand": {
    date: "12.04.2024",
    tags: ["Identity", "Type", "Spacing", "Brand", "System", "Repeat"],
  },
  "typography-deep-dive": {
    date: "11.20.2024",
    tags: ["Type", "Variable", "Scale", "Figma", "Editorial", "Specimen"],
  },
};

export type ArticleRecord = BulletinArticle & {
  number: string;
  date: string;
  postedBy: string;
  tags: string[];
  image?: Extract<ArticleBlock, { type: "figure" }>;
};

export function getBulletinArticle(id: string): BulletinArticle | undefined {
  return bulletinArticles[id];
}

export function getArticleRecord(id: string): ArticleRecord | undefined {
  const article = bulletinArticles[id];
  if (!article) return undefined;

  const index = Object.keys(bulletinArticles).indexOf(id);
  const record = articleRecords[id];
  const image = article.blocks.find((block) => block.type === "figure");

  return {
    ...article,
    number: String(index + 1).padStart(2, "0"),
    date: record?.date ?? "",
    postedBy: article.byline.replace(/^By\s+/i, ""),
    tags: record?.tags ?? [article.category],
    image: image?.type === "figure" ? image : undefined,
  };
}