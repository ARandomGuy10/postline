import { NavLink } from "react-router";
import { Icon, type IconName } from "./Icon";
import "./Button.css";

/** Icon-only navigation link with an accessible name. */
export function IconLink({ to, icon, label, end }: { to: string; icon: IconName; label: string; end?: boolean }) {
  return (
    <NavLink to={to} end={end} aria-label={label} title={label} className="pl-iconbtn">
      <Icon name={icon} />
    </NavLink>
  );
}

/**
 * Sidebar link: an icon on the narrow rail, icon + label (+ an optional count) on the wide sidebar.
 * Which one shows is CSS only (Shell.css), so the same markup serves both.
 */
export function SideLink({ to, icon, label, count }: { to: string; icon: IconName; label: string; count?: number }) {
  return (
    <NavLink to={to} aria-label={count ? `${label}, ${count}` : label} title={label} className="pl-iconbtn pl-side">
      <Icon name={icon} />
      <span className="pl-side__label">{label}</span>
      {count ? <span className="pl-side__count">{count}</span> : null}
    </NavLink>
  );
}
