import { cloneElement, useRef, useState, type ReactElement } from "react";
import {
  autoUpdate, flip, FloatingFocusManager, FloatingPortal, offset, shift, useClick, useDismiss, useFloating, useInteractions,
  useListNavigation, useRole, useTypeahead, type OffsetOptions, type Placement,
} from "@floating-ui/react";
import { Icon, type IconName } from "./Icon";
import "./Floating.css";

export type MenuItem =
  | { label: string; icon?: IconName; hint?: string; danger?: boolean; disabled?: boolean; onSelect: () => void }
  | "separator";

/** Overflow and action menus. Renders in a portal, flips up when there's no room, closes on outside press and Escape. */
/**
 * Gap between trigger and menu. A trigger inside a [data-menu-anchor] panel (the rail) opens beside the
 * panel's outer edge, not beside the button, so the menu never sits on top of the panel.
 */
const clearAnchor: OffsetOptions = ({ elements, placement }) => {
  const ref = elements.reference;
  const anchor = ref instanceof Element ? ref.closest("[data-menu-anchor]") : null;
  if (!anchor || !(ref instanceof Element)) return 6;
  const a = anchor.getBoundingClientRect(), r = ref.getBoundingClientRect();
  const side = placement.split("-")[0];
  if (side !== "right" && side !== "left") return 6;
  return Math.max(6, (side === "right" ? a.right - r.right : r.left - a.left) + 10);
};

export function Menu({ trigger, items, placement = "bottom-end" }: { trigger: ReactElement<Record<string, unknown>>; items: MenuItem[]; placement?: Placement }) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<(HTMLElement | null)[]>([]);
  const labels = items.map((i) => (i === "separator" ? null : i.label));
  const { refs, floatingStyles, context } = useFloating({
    open, onOpenChange: setOpen, placement, whileElementsMounted: autoUpdate,
    middleware: [offset(clearAnchor), flip({ padding: 8 }), shift({ padding: 8 })],
  });
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    useClick(context), useDismiss(context), useRole(context, { role: "menu" }),
    useListNavigation(context, { listRef, activeIndex: active, onNavigate: setActive, loop: true }),
    useTypeahead(context, { listRef: { current: labels }, activeIndex: active, onMatch: open ? setActive : undefined }),
  ]);
  return (
    <>
      {cloneElement(trigger, { ref: refs.setReference, ...getReferenceProps(), "aria-expanded": open })}
      {open && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div ref={refs.setFloating} style={floatingStyles} className="pl-pop" {...getFloatingProps()}>
              {items.map((it, i) => {
                if (it === "separator") return <div key={`s${i}`} className="pl-sep" role="separator" />;
                const me = i;
                return (
                  <button
                    key={it.label}
                    type="button"
                    role="menuitem"
                    tabIndex={active === me ? 0 : -1}
                    aria-disabled={it.disabled || undefined}
                    data-active={active === me}
                    className={`pl-item${it.danger ? " pl-item--danger" : ""}`}
                    ref={(n) => { listRef.current[me] = n; }}
                    {...getItemProps({
                      onClick() {
                        if (it.disabled) return;
                        it.onSelect();
                        setOpen(false);
                      },
                    })}
                  >
                    {it.icon && <Icon name={it.icon} size={16} />}
                    {it.label}
                    {it.hint && <span className="pl-item__hint">{it.hint}</span>}
                  </button>
                );
              })}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
}
