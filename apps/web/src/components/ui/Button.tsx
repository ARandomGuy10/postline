import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { Icon, type IconName } from "./Icon";
import "./Button.css";

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> {
  variant?: "primary" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: IconName;
  kbd?: string;
  block?: boolean;
  type?: "button" | "submit";
  children?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = "secondary", size = "md", icon, kbd, block, className, children, type = "button", ...rest },
  ref,
) {
  const cls = ["pl-btn", `pl-btn--${variant}`, size !== "md" && `pl-btn--${size}`, block && "pl-btn--block", className].filter(Boolean).join(" ");
  return (
    <button ref={ref} type={type} className={cls} {...rest}>
      {icon && <Icon name={icon} />}
      {children !== undefined && <span className="pl-btn__label">{children}</span>}
      {kbd && <Kbd>{kbd}</Kbd>}
    </button>
  );
});

export function Kbd({ children }: { children: ReactNode }) {
  return <kbd className="pl-kbd">{children}</kbd>;
}

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type" | "children"> {
  icon: IconName;
  label: string;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton({ icon, label, className, ...rest }, ref) {
  return (
    <button ref={ref} type="button" aria-label={label} title={label} className={["pl-iconbtn", className].filter(Boolean).join(" ")} {...rest}>
      <Icon name={icon} />
    </button>
  );
});
