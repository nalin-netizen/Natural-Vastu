/** Maps /images/name.jpg to the pre-generated /images/r/name-<width>.webp files. */
export default function imageLoader({ src, width }: { src: string; width: number }): string {
  return `${src.replace(/^\/images\//, "/images/r/").replace(/\.jpg$/, "")}-${width}.webp`;
}
