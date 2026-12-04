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
