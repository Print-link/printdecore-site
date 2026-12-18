/**
 * Clips for the desktop hero's video grid, grouped by what is being printed.
 *
 * Each small tile in the grid belongs to one category and only ever shows
 * that category's clips; the large tile walks the categories and puts the
 * category's word in the headline.
 *
 * The files live in /public/hero-reel: free Pexels clips (Pexels licence),
 * trimmed to 8 s at 960 px, silent use, with a poster frame beside each one.
 * Swap in our own footage by replacing the files and keeping the names, or
 * by adding entries here.
 */

export interface HeroClip {
  /** What the clip shows, for screen readers */
  label: string;
  src: string;
  poster: string;
}

export interface HeroCategory {
  id: "tshirts" | "banners" | "documents" | "mugs" | "towels" | "posters";
  /** The word the headline shows: "Order ___ from shops near you" */
  word: string;
  /** The tile's label */
  tag: string;
  /** Shown beside the tag on the large tile and on hover */
  detail: string;
  clips: HeroClip[];
}

const clips = (id: HeroCategory["id"], labels: string[]): HeroClip[] =>
  labels.map((label, i) => ({
    label,
    src: `/hero-reel/${id}-${i + 1}.mp4`,
    poster: `/hero-reel/${id}-${i + 1}.jpg`,
  }));

export const HERO_CATEGORIES: Record<HeroCategory["id"], HeroCategory> = {
  tshirts: {
    id: "tshirts",
    word: "T-shirts",
    tag: "T-shirts",
    detail: "Screen and heat-press printing",
    clips: clips("tshirts", [
      "Screen printing designs on white T-shirts",
      "A T-shirt being printed, up close",
      "Screen printing a shirt",
      "Screen printing in a workshop",
    ]),
  },
  banners: {
    id: "banners",
    word: "banners",
    tag: "Banners",
    detail: "Large format, with eyelets",
    clips: clips("banners", [
      "A printed banner being installed",
      "A large-format printer at work",
      "Colourful designs on a large-format printer",
      "A tarpaulin banner printer",
      "A road sign being printed",
    ]),
  },
  documents: {
    id: "documents",
    word: "documents",
    tag: "Documents",
    detail: "Copies, reports, laminating",
    clips: clips("documents", [
      "Paper going into a printer",
      "Starting a job on an office printer",
      "Print shop staff stacking paper",
      "A plan coming out of a printer",
      "A card coming out of a laminator",
    ]),
  },
  mugs: {
    id: "mugs",
    word: "branded mugs",
    tag: "Mugs",
    detail: "Your logo on every cup",
    clips: clips("mugs", [
      "A custom printed mug",
      "An advert printed on cups",
      "A black mug with printed text",
      "A printed mug outdoors",
      "A custom mug and a greeting card",
    ]),
  },
  towels: {
    id: "towels",
    word: "custom towels",
    tag: "Towels",
    detail: "Embroidered names and logos",
    clips: clips("towels", [
      "An embroidery machine stitching a name",
      "An embroidery machine at work",
      "Machine embroidery up close",
      "Folded hotel towels",
      "Picking up a towel",
    ]),
  },
  posters: {
    id: "posters",
    word: "posters",
    tag: "Posters & flyers",
    detail: "A2 posters, A5 flyers",
    clips: clips("posters", [
      "Event flyers laid out on a table",
      "A colour poster coming off the press",
      "Colour prints rolling off a printer",
      "A printed sale poster",
      "Holding up printed sale posters",
    ]),
  },
};

/** The order the large tile (and the headline) walks the categories */
export const FEATURE_ORDER: HeroCategory[] = (["tshirts", "banners", "mugs", "documents", "towels", "posters"] as const).map(
  (id) => HERO_CATEGORIES[id],
);
