/**
 * Prefix a path in `public/` with the deployment base path.
 *
 * Next applies `basePath` to `next/link` and `next/image` automatically, but not
 * to a hand-written `<img>` or `<picture>`. The site uses those so it can ship
 * real art direction and srcset attributes, which a static export cannot get
 * from the image optimizer, so those paths need prefixing here.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function asset(path: string): string {
  return `${basePath}${path}`;
}

/** Build a srcset from `public/images/<name>-<width>.jpg` variants. */
export function srcSet(name: string, widths: number[]): string {
  return widths.map((w) => `${asset(`/images/${name}-${w}.jpg`)} ${w}w`).join(", ");
}
