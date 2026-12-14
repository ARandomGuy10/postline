import { Navigate, useSearchParams } from "react-router";
import { firstUrl } from "@postline/shared";

/** Where the app opens by default; the capture sheet opens on top of it. */
export const CAPTURE_HOME = "/p/all/today";

/**
 * /capture?title=&text=&url= (the Android share sheet, the home screen
 * shortcut): opens the capture sheet with what was shared already filled in.
 * Android usually sends a link inside text, so it is pulled out into the link field.
 */
export function CaptureRedirect() {
  const [params] = useSearchParams();
  const title = params.get("title")?.trim() ?? "";
  let text = params.get("text")?.trim() ?? "";
  const url = params.get("url")?.trim() || firstUrl(text) || "";
  if (url) text = text.replace(url, "").trim();
  if (title && !text.includes(title) && title !== url) text = text ? `${title}\n${text}` : title;
  const next = new URLSearchParams({ capture: "1" });
  if (text) next.set("ctext", text.slice(0, 2000));
  if (url) next.set("curl", url.slice(0, 2000));
  return <Navigate to={`${CAPTURE_HOME}?${next}`} replace />;
}
