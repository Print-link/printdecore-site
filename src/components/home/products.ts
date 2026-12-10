/**
 * What customers can order. Shared by the hero and the "What we print" picker.
 */

import largeFormatPress from "../../assets/optimized/large-format-press.webp";
import rollupBanners from "../../assets/optimized/rollup-banners.webp";
import officePrint from "../../assets/optimized/office-print.webp";
import stickerRolls from "../../assets/optimized/sticker-rolls.webp";
import dieCutStickers from "../../assets/optimized/die-cut-stickers.webp";
import photoPrinter from "../../assets/optimized/photo-printer.webp";
import offsetPress from "../../assets/optimized/offset-press.webp";

export interface Product {
  id: string;
  name: string;
  /** Short label for chips */
  short: string;
  summary: string;
  image: string;
  imageAlt: string;
  detailImage: string;
  detailAlt: string;
  specs: { label: string; value: string }[];
}

export const PRODUCTS: Product[] = [
  {
    id: "large-format",
    short: "Banners",
    name: "Banners and large format",
    summary:
      "Shopfront banners, roll-up stands, posters and vinyl signage, printed on wide-format machines.",
    image: largeFormatPress,
    imageAlt: "A wide-format printer laying down a full-colour banner",
    detailImage: rollupBanners,
    detailAlt: "Two printed roll-up banner stands",
    specs: [
      { label: "Common jobs", value: "Flex banners, roll-ups, posters, wall vinyl" },
      { label: "Sizes", value: "A2 up to custom wide-format" },
      { label: "Materials", value: "Flex, vinyl, PVC, canvas" },
      { label: "Good for", value: "Shopfronts, events, campaigns" },
    ],
  },
  {
    id: "documents",
    short: "Flyers and cards",
    name: "Documents and stationery",
    summary:
      "Flyers, brochures, business cards and reports, from a single page to a full print run.",
    image: offsetPress,
    imageAlt: "Printed sheets running through an offset press",
    detailImage: officePrint,
    detailAlt: "A man collecting printed pages from an office printer",
    specs: [
      { label: "Common jobs", value: "Flyers, brochures, business cards, reports" },
      { label: "Sizes", value: "A6 to A3" },
      { label: "Paper", value: "80 to 350 gsm, matte or gloss" },
      { label: "Good for", value: "Offices, menus, handouts, schools" },
    ],
  },
  {
    id: "stickers",
    short: "Stickers",
    name: "Stickers and labels",
    summary:
      "Product labels on rolls, die-cut stickers and branded seals for packaging.",
    image: stickerRolls,
    imageAlt: "Rolls of printed product labels",
    detailImage: dieCutStickers,
    detailAlt: "A pile of die-cut brand stickers",
    specs: [
      { label: "Common jobs", value: "Roll labels, die-cut stickers, seals" },
      { label: "Finishes", value: "Gloss, matte, clear, metallic" },
      { label: "Cut", value: "Square, round or custom die-cut" },
      { label: "Good for", value: "Packaging, branding, giveaways" },
    ],
  },
  {
    id: "custom",
    short: "Photos and merch",
    name: "Photos and custom jobs",
    summary:
      "Photo prints, T-shirts, branded merchandise and anything that needs a specialist shop.",
    image: photoPrinter,
    imageAlt: "A photo printer producing a sheet of colour photographs",
    detailImage: photoPrinter,
    detailAlt: "A photo printer producing a sheet of colour photographs",
    specs: [
      { label: "Common jobs", value: "Photo prints, T-shirts, branded merch" },
      { label: "Quantities", value: "One-offs to bulk orders" },
      { label: "Files", value: "PDF, PNG, JPG, AI, PSD, SVG and more" },
      { label: "Good for", value: "Gifts, teams, launches, events" },
    ],
  },
];
