import type { ReactNode } from "react";
import { Icon } from "../ui";
import "./phone.css";

/** A quiet line on the phone for work that stays on a computer (recipe steps, settings, folders). */
export function EditOnComputer({ children, action }: { children: ReactNode; action?: ReactNode }) {
  return (
    <p className="pl-oncomputer">
      <Icon name="laptop" />
      <span>{children}</span>
      {action}
    </p>
  );
}
