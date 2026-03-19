import sparklesDefault from "./assets/sparkles-default.svg";
import sparklesBrand from "./assets/sparkles-brand.svg";
import arrowRightDefault from "./assets/arrow-right-default.svg";
import arrowRightBrand from "./assets/arrow-right-brand.svg";
import layoutGridDefault from "./assets/layout-grid-default.svg";
import layoutGridBrand from "./assets/layout-grid-brand.svg";
import packageSearchDefault from "./assets/package-search-default.svg";
import packageSearchBrand from "./assets/package-search-brand.svg";

export type AppIconName =
  | "sparkles"
  | "arrow-right"
  | "layout-grid"
  | "package-search";
export type AppIconTone = "default" | "brand";

export const iconManifest = {
  sparkles: {
    default: { src: sparklesDefault },
    brand: { src: sparklesBrand },
  },
  "arrow-right": {
    default: { src: arrowRightDefault },
    brand: { src: arrowRightBrand },
  },
  "layout-grid": {
    default: { src: layoutGridDefault },
    brand: { src: layoutGridBrand },
  },
  "package-search": {
    default: { src: packageSearchDefault },
    brand: { src: packageSearchBrand },
  },
} as const;
