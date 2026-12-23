// Generates the responsive WebP files served by src/lib/image-loader.ts.
// Run `npm run images` after adding or replacing a photo in public/images.
import { mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const SOURCE = "public/images";
const OUTPUT = path.join(SOURCE, "r");
const WIDTHS = [400, 800, 1200, 1600]; // keep in step with next.config.ts deviceSizes
const LOGO = path.join(SOURCE, "natural-vastu-logo.png");

await rm(OUTPUT, { recursive: true, force: true });
await mkdir(OUTPUT, { recursive: true });

const photos = (await readdir(SOURCE)).filter((file) => file.endsWith(".jpg"));

await Promise.all(
  photos.flatMap((file) =>
    WIDTHS.map((width) =>
      sharp(path.join(SOURCE, file))
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: 74 })
        .toFile(path.join(OUTPUT, `${path.basename(file, ".jpg")}-${width}.webp`))
    )
  )
);

// Shared by the header and the first-visit loader; 400px stays sharp at the loader's size.
await sharp(LOGO).resize({ width: 400 }).webp({ quality: 80 }).toFile(path.join(OUTPUT, "logo-400.webp"));
await sharp(LOGO)
  .resize({ width: 96, height: 96, fit: "contain", background: "#ffffff" })
  .png()
  .toFile(path.join(OUTPUT, "icon.png"));
