import brocconi from "../assets/sketches/brocconi.png";
import catholicChurch from "../assets/sketches/catholic-church.png";
import kunsthausZurich from "../assets/sketches/kunsthaus-zurich.png";
import stBenedict from "../assets/sketches/st-benedict.png";
import thermeVals from "../assets/sketches/therme-vals.png";
import type { ImageMetadata } from "astro";

export type SiteImage = {
  src: ImageMetadata;
  alt: string;
  caption: string;
};

export const sketchImages = [
  {
    src: brocconi,
    alt: "brocconi sketch",
    caption: "study sketch / brocconi",
  },
  {
    src: catholicChurch,
    alt: "catholic church sketch",
    caption: "study sketch / catholic church",
  },
  {
    src: kunsthausZurich,
    alt: "kunsthaus zurich sketch",
    caption: "study sketch / kunsthaus zurich",
  },
  {
    src: stBenedict,
    alt: "st benedict sketch",
    caption: "study sketch / st benedict",
  },
  {
    src: thermeVals,
    alt: "therme vals sketch",
    caption: "study sketch / therme vals",
  },
] satisfies SiteImage[];
