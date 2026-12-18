/**
 * Clips for the hero's video wall.
 *
 * PREVIEW ONLY: these are free Pexels clips, loaded straight from Pexels, so
 * the design can be seen before our own videos exist. Replace each entry with
 * our uploaded videos (e.g. /hero-reel/flyers.mp4 in /public) before launch.
 *
 * Keep each video short (6–10 s), silent, around 720p and under ~2 MB, with a
 * small poster image (about 480 px wide). `shape` sets the tile: "tall" for
 * portrait clips, "wide" for landscape.
 */

export interface ReelClip {
  id: string;
  /** What the clip shows, for screen readers */
  label: string;
  src: string;
  poster: string;
  shape: "tall" | "wide";
  /** The word the headline shows while this clip plays: "Order ___ from…" */
  word: string;
  /** The label on the tile while it plays */
  tag: string;
  detail: string;
}

const PX = "https://videos.pexels.com/video-files";
const poster = (id: number, file: string) =>
  `https://images.pexels.com/videos/${id}/${file}?auto=compress&cs=tinysrgb&w=480`;

export const HERO_REEL: ReelClip[] = [
  {
    id: "flyers",
    label: "Event flyers laid out on a table",
    src: `${PX}/31789731/13542378_2560_1440_25fps.mp4`,
    poster: poster(31789731, "pexels-photo-31789731.jpeg"),
    shape: "wide",
    word: "flyers",
    tag: "Flyers",
    detail: "A5, full colour",
  },
  {
    id: "mug-close",
    label: "A custom printed mug",
    src: `${PX}/8342431/8342431-hd_1080_1920_30fps.mp4`,
    poster: poster(8342431, "business-card-coffee-color-8342431.jpeg"),
    shape: "tall",
    word: "mugs",
    tag: "Mugs",
    detail: "Full-wrap photo print",
  },
  {
    id: "colour-poster",
    label: "A colour poster coming off the press",
    src: `${PX}/3936483/3936483-hd_1920_1080_30fps.mp4`,
    poster: poster(3936483, "pexels-photo-3936483.jpeg"),
    shape: "wide",
    word: "posters",
    tag: "Posters",
    detail: "A2, gloss",
  },
  {
    id: "laminator",
    label: "A printed sheet coming out of a laminator",
    src: `${PX}/11597648/11597648-hd_1080_1920_24fps.mp4`,
    poster: poster(11597648, "broke-broll-clear-plastic-close-up-11597648.jpeg"),
    shape: "tall",
    word: "laminated cards",
    tag: "Laminated cards",
    detail: "ID cards and menus",
  },
  {
    id: "paper-printer",
    label: "Paper going into an office printer",
    src: `${PX}/10476939/10476939-hd_1920_1080_25fps.mp4`,
    poster: poster(10476939, "fingerprint-hand-printer-sticker-10476939.jpeg"),
    shape: "wide",
    word: "documents",
    tag: "Documents",
    detail: "A4, black and white",
  },
  {
    id: "card-black-mug",
    label: "A greeting card beside a black mug",
    src: `${PX}/8342166/8342166-hd_1080_1920_30fps.mp4`,
    poster: poster(8342166, "business-coffee-dawn-leather-8342166.jpeg"),
    shape: "tall",
    word: "gift sets",
    tag: "Gift sets",
    detail: "Card and mug",
  },
  {
    id: "screen-printing",
    label: "Screen printing a design",
    src: `${PX}/34888657/14781069_1920_1080_30fps.mp4`,
    poster: poster(34888657, "pexels-photo-34888657.jpeg"),
    shape: "wide",
    word: "T-shirts",
    tag: "T-shirts",
    detail: "Screen printed",
  },
  {
    id: "banner-install",
    label: "A large banner being installed",
    src: `${PX}/36602542/15519002_1080_1920_59fps.mp4`,
    poster: poster(36602542, "pexels-photo-36602542.jpeg"),
    shape: "tall",
    word: "banners",
    tag: "Banners",
    detail: "Large format, with eyelets",
  },
  {
    id: "cup-print",
    label: "An advert printed on a ceramic cup",
    src: `${PX}/3512731/3512731-hd_1920_1080_30fps.mp4`,
    poster: poster(3512731, "free-video-3512731.jpg"),
    shape: "wide",
    word: "branded cups",
    tag: "Branded cups",
    detail: "Your logo on merchandise",
  },
  {
    id: "mug-card",
    label: "A customised mug and greeting card",
    src: `${PX}/8342204/8342204-hd_1080_1920_30fps.mp4`,
    poster: poster(8342204, "art-breakfast-business-caffeine-8342204.jpeg"),
    shape: "tall",
    word: "mugs",
    tag: "Mugs",
    detail: "Name and message",
  },
  {
    id: "menu-stand",
    label: "A printed menu placed on a stand",
    src: `${PX}/8426099/8426099-uhd_2732_1440_25fps.mp4`,
    poster: poster(8426099, "at-work-cafe-cafeteria-catering-8426099.jpeg"),
    shape: "wide",
    word: "menus",
    tag: "Menus",
    detail: "Table stands",
  },
  {
    id: "press-sheets",
    label: "A press printing paper sheets",
    src: `${PX}/29975898/12863423_2560_1440_24fps.mp4`,
    poster: poster(29975898, "factories-factory-fibre-machinery-29975898.jpeg"),
    shape: "wide",
    word: "brochures",
    tag: "Brochures",
    detail: "Offset press, long runs",
  },
  {
    id: "sale-signs",
    label: "Printed sale signs on a table",
    src: `${PX}/6114641/6114641-uhd_2732_1440_25fps.mp4`,
    poster: poster(6114641, "pexels-photo-6114641.jpeg"),
    shape: "wide",
    word: "signs",
    tag: "Signs",
    detail: "Sale and promo",
  },
  {
    id: "paper-stacks",
    label: "Print shop staff stacking paper",
    src: `${PX}/38826409/16504008_2560_1440_60fps.mp4`,
    poster: poster(38826409, "pexels-photo-38826409.jpeg"),
    shape: "wide",
    word: "booklets",
    tag: "Booklets",
    detail: "Stapled and bound",
  },
];
