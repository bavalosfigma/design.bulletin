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

export function getBulletinArticle(id: string): BulletinArticle | undefined {
  return bulletinArticles[id];
}