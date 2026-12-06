import { useRef, useState } from "react";
import {
  autoUpdate, flip, FloatingFocusManager, FloatingPortal, offset, shift, size, useClick, useDismiss, useFloating, useInteractions,
  useListNavigation, useRole, useTypeahead,
} from "@floating-ui/react";
import { Icon } from "./Icon";
import "./Floating.css";

export interface Option<T extends string | number> { value: T; label: string }

/** The app's only select. Never use a native <select>: it can't be themed and looks different on every OS. */
export function Select<T extends string | number>({
  value, options, onChange, label, size: sz = "md", id,
}: { value: T; options: Option<T>[]; onChange: (v: T) => void; label: string; size?: "sm" | "md"; id?: string }) {
  const [open, setOpen] = useState(false);
  const selectedIndex = Math.max(0, options.findIndex((o) => o.value === value));
  const [active, setActive] = useState<number | null>(null);
  const listRef = useRef<(HTMLElement | null)[]>([]);
  const { refs, floatingStyles, context } = useFloating({
    open, onOpenChange: setOpen, placement: "bottom-start", whileElementsMounted: autoUpdate,
    middleware: [
      offset(6), flip({ padding: 8 }), shift({ padding: 8 }),
      size({ apply({ rects, elements }) { elements.floating.style.minWidth = `${rects.reference.width}px`; } }),
    ],
  });
  const { getReferenceProps, getFloatingProps, getItemProps } = useInteractions([
    useClick(context), useDismiss(context), useRole(context, { role: "listbox" }),
    useListNavigation(context, { listRef, activeIndex: active, selectedIndex, onNavigate: setActive, loop: true }),
    useTypeahead(context, { listRef: { current: options.map((o) => o.label) }, activeIndex: active, selectedIndex, onMatch: open ? setActive : (i) => onChange(options[i]!.value) }),
  ]);
  const pick = (i: number) => {
    onChange(options[i]!.value);
    setOpen(false);
  };
  return (
    <>
      <button type="button" id={id} ref={refs.setReference} aria-label={label} className={`pl-select${sz === "sm" ? " pl-select--sm" : ""}`} {...getReferenceProps()}>
        <span>{options[selectedIndex]?.label}</span>
        <Icon name="chevron-down" size={16} />
      </button>
      {open && (
        <FloatingPortal>
          <FloatingFocusManager context={context} modal={false}>
            <div ref={refs.setFloating} style={floatingStyles} className="pl-pop" {...getFloatingProps()}>
              {options.map((o, i) => (
                <button
                  key={String(o.value)}
                  type="button"
                  role="option"
                  aria-selected={i === selectedIndex}
                  tabIndex={active === i ? 0 : -1}
                  data-active={active === i}
                  className="pl-item"
                  ref={(n) => { listRef.current[i] = n; }}
                  {...getItemProps({ onClick: () => pick(i), onKeyDown: (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pick(i); } } })}
                >
                  {o.label}
                  {i === selectedIndex && <Icon name="check" size={16} className="pl-item__check" />}
                </button>
              ))}
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </>
  );
}
