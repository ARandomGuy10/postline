import { WALLPAPER_MAX_CHARS, WALLPAPER_MAX_SIDE } from "@postline/shared";

/**
 * Shrinks an uploaded wallpaper to a JPEG data URL that fits WALLPAPER_MAX_CHARS, and reads
 * the colour the Auto accent takes from it: the average hue of its most colourful pixels
 * (null when the photo is close to grey, so Auto falls back to coral).
 */
export async function prepareWallpaper(file: File): Promise<{ photo: string; hue: number | null }> {
  const bitmap = await createImageBitmap(file);
  try {
    const hue = hueOf(bitmap);
    for (const [side, quality] of [[WALLPAPER_MAX_SIDE, 0.82], [WALLPAPER_MAX_SIDE, 0.7], [1920, 0.72], [1600, 0.68]] as const) {
      const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(bitmap.width * scale);
      canvas.height = Math.round(bitmap.height * scale);
      canvas.getContext("2d")!.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
      const photo = canvas.toDataURL("image/jpeg", quality);
      if (photo.length <= WALLPAPER_MAX_CHARS) return { photo, hue };
    }
  } finally {
    bitmap.close();
  }
  throw new Error("That picture is too big even after shrinking. Try a smaller one");
}

function hueOf(bitmap: ImageBitmap): number | null {
  const canvas = document.createElement("canvas");
  canvas.width = 96;
  canvas.height = 60;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return dominantHue(ctx.getImageData(0, 0, canvas.width, canvas.height).data);
}

/** Average hue (0-359) of the most colourful fifth of the pixels in RGBA data, or null for a grey picture. */
export function dominantHue(rgba: ArrayLike<number>): number | null {
  const px: { w: number; h: number }[] = [];
  for (let i = 0; i + 2 < rgba.length; i += 4) {
    const r = rgba[i]! / 255, g = rgba[i + 1]! / 255, b = rgba[i + 2]! / 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), c = max - min;
    if (c === 0) { px.push({ w: 0, h: 0 }); continue; }
    const h = max === r ? ((g - b) / c + 6) % 6 : max === g ? (b - r) / c + 2 : (r - g) / c + 4;
    px.push({ w: c, h: h * 60 }); // chroma: how colourful, weighted by brightness already
  }
  px.sort((a, b) => b.w - a.w);
  const top = px.slice(0, Math.max(1, Math.floor(px.length / 5)));
  const strength = top.reduce((s, p) => s + p.w, 0) / top.length;
  if (strength < 0.12) return null;
  let x = 0, y = 0;
  for (const p of top) { x += Math.cos((p.h * Math.PI) / 180) * p.w; y += Math.sin((p.h * Math.PI) / 180) * p.w; }
  return Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360);
}
