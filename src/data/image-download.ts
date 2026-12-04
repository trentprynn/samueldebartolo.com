import { parse } from "node:path";

export function imageDownloadName(src: string, extension: "jpg" | "png") {
  const { name } = parse(new URL(src, "file:///").pathname);
  // Astro emits imported assets as name.[hash].ext in production.
  const stem = import.meta.env.PROD ? parse(name).name : name;
  return `${decodeURIComponent(stem)}.${extension}`;
}
