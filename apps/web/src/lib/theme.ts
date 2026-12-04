// Theme switching: sets data-theme on <html>; themes.css holds the values.
export const THEMES = [
  { id: "lightbox-dark", label: "Dark" },
  { id: "lightbox-light", label: "Light" },
] as const;
export type ThemeId = (typeof THEMES)[number]["id"];

export function currentTheme(): ThemeId {
  return (document.documentElement.dataset.theme as ThemeId) ?? "lightbox-dark";
}

export function setTheme(id: ThemeId) {
  document.documentElement.dataset.theme = id;
  try { localStorage.setItem("pl-theme", id); } catch { /* private mode */ }
}
