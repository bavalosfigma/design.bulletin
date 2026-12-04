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

const filler =
  "Lorem ipsum dolor sit amet consectetur. Ullamcorper mi pretium leo id sit amet consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";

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
        "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam. Eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.",
      ),
      p(
        "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt.",
      ),
      fig("wide", "Fig. 1 — Hero frame placeholder"),
      p(
        "Neque porro quisquam est, qui dolorem ipsum quia dolor sit amet, consectetur, adipisci velit. Ut enim ad minima veniam, quis nostrum exercitationem ullam corporis suscipit laboriosam.",
      ),
      p(filler),
      p(
        "At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident.",
      ),
      fig("tall", "Fig. 2 — Detail crop placeholder"),
      p(filler),
      p(
        "Similique sunt in culpa qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio.",
      ),
      p(
        "Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus id quod maxime placeat facere possimus, omnis voluptas assumenda est.",
      ),
      fig("square"),
      p(filler),
      p(
        "Temporibus autem quibusdam et aut officiis debitis aut rerum necessitatibus saepe eveniet ut et voluptates repudiandae sint et molestiae non recusandae.",
      ),
      p(
        "Itaque earum rerum hic tenetur a sapiente delectus, ut aut reiciendis voluptatibus maiores alias consequatur aut perferendis doloribus asperiores repellat.",
      ),
      fig("wide", "Fig. 3 — Spread placeholder"),
      p(filler),
      p(
        "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident.",
      ),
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
        "Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Cras mattis consectetur purus sit amet fermentum. Morbi leo risus, porta ac consectetur ac, vestibulum at eros.",
      ),
      fig("wide", "Fig. 1 — Site plan placeholder"),
      p(
        "Nullam quis risus eget urna mollis ornare vel eu leo. Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus.",
      ),
      p(filler),
      p(
        "Donec ullamcorper nulla non metus auctor fringilla. Maecenas sed diam eget risus varius blandit sit amet non magna. Vestibulum id ligula porta felis euismod semper.",
      ),
      fig("tall", "Fig. 2 — Material study placeholder"),
      p(filler),
      p(
        "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Cum sociis natoque penatibus et magnis dis parturient montes.",
      ),
      p(
        "Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh, ut fermentum massa justo sit amet risus.",
      ),
      fig("wide"),
      p(filler),
      fig("square", "Fig. 3 — Swatch grid placeholder"),
      p(
        "Maecenas faucibus mollis interdum. Cras justo odio, dapibus ac facilisis in, egestas eget quam. Praesent commodo cursus magna, vel scelerisque nisl consectetur et.",
      ),
      p(filler),
      p(
        "Etiam porta sem malesuada magna mollis euismod. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor. Duis mollis, est non commodo luctus.",
      ),
      fig("tall", "Fig. 4 — Install moment placeholder"),
      p(filler),
      p(
        "Curabitur blandit tempus porttitor. Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Sed posuere consectetur est at lobortis.",
      ),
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
        "Aenean lacinia bibendum nulla sed consectetur. Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Fusce dapibus, tellus ac cursus commodo.",
      ),
      p(filler),
      fig("square", "Fig. 1 — Shader preview placeholder"),
      p(
        "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Nullam quis risus eget urna mollis ornare vel eu leo.",
      ),
      p(filler),
      p(
        "Etiam porta sem malesuada magna mollis euismod. Vivamus sagittis lacus vel augue laoreet rutrum faucibus dolor auctor.",
      ),
      fig("wide", "Fig. 2 — Timeline still placeholder"),
      p(filler),
      p(
        "Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Cras mattis consectetur purus sit amet fermentum.",
      ),
      fig("tall"),
      p(filler),
      p(
        "Cum sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Donec sed odio dui. Sed posuere consectetur est at lobortis.",
      ),
      p(
        "Maecenas sed diam eget risus varius blandit sit amet non magna. Nullam id dolor id nibh ultricies vehicula ut id elit.",
      ),
      fig("wide", "Fig. 3 — Plugin UI placeholder"),
      p(filler),
      p(
        "Integer posuere erat a ante venenatis dapibus posuere velit aliquet. Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum.",
      ),
      fig("square", "Fig. 4 — Output frame placeholder"),
      p(filler),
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
        "Curabitur blandit tempus porttitor. Maecenas faucibus mollis interdum. Nullam id dolor id nibh ultricies vehicula ut id elit.",
      ),
      p(filler),
      fig("wide", "Fig. 1 — Type scale placeholder"),
      p(
        "Cras justo odio, dapibus ac facilisis in, egestas eget quam. Integer posuere erat a ante venenatis dapibus posuere velit aliquet.",
      ),
      p(filler),
      fig("tall", "Fig. 2 — Specimen placeholder"),
      p(
        "Aenean eu leo quam. Pellentesque ornare sem lacinia quam venenatis vestibulum. Donec sed odio dui. Sed posuere consectetur est at lobortis.",
      ),
      p(filler),
      p(
        "Vestibulum id ligula porta felis euismod semper. Fusce dapibus, tellus ac cursus commodo, tortor mauris condimentum nibh.",
      ),
      fig("square"),
      p(filler),
      fig("wide", "Fig. 3 — Comparison placeholder"),
      p(
        "Morbi leo risus, porta ac consectetur ac, vestibulum at eros. Etiam porta sem malesuada magna mollis euismod.",
      ),
      p(filler),
      p(
        "Duis mollis, est non commodo luctus, nisi erat porttitor ligula, eget lacinia odio sem nec elit. Cras mattis consectetur purus sit amet fermentum.",
      ),
      fig("tall", "Fig. 4 — Detail placeholder"),
      p(filler),
      p(
        "Praesent commodo cursus magna, vel scelerisque nisl consectetur et. Cum sociis natoque penatibus et magnis dis parturient montes.",
      ),
      p(filler),
    ],
  },
};

export function getBulletinArticle(id: string): BulletinArticle | undefined {
  return bulletinArticles[id];
}