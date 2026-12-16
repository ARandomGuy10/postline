/** The photo behind the wallpaper styles. Always mounted; wallpaper.css shows it only while <html> has data-wp. */
export function Wallpaper() {
  return (
    <div className="pl-wall" aria-hidden="true">
      <div className="pl-wall__img" />
      <div className="pl-wall__tone" />
      <div className="pl-wall__dim" />
    </div>
  );
}
