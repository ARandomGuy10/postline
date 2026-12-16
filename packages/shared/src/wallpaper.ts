// The owner's own wallpaper (Settings > Appearance > Upload your own). The browser
// shrinks it to a JPEG data URL first; it is kept in D1 (one per workspace), so it
// costs nothing and needs no R2.

/** Longest side of an uploaded wallpaper after shrinking, in pixels. */
export const WALLPAPER_MAX_SIDE = 2560;
/** The data URL may be at most this long (about 1.1 MB of JPEG); D1 rows top out near 2 MB. */
export const WALLPAPER_MAX_CHARS = 1_500_000;
