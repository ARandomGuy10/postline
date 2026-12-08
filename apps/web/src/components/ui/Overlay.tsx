import type { ReactNode } from "react";
import { FloatingFocusManager, FloatingOverlay, FloatingPortal, useDismiss, useFloating, useInteractions, useRole } from "@floating-ui/react";
import { IconButton } from "./Button";
import "./Overlay.css";

interface OverlayProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  footer?: ReactNode;
  headerExtra?: ReactNode;
}

function useModal(open: boolean, onClose: () => void) {
  const { refs, context } = useFloating({ open, onOpenChange: (o) => !o && onClose() });
  const { getFloatingProps } = useInteractions([useDismiss(context, { outsidePressEvent: "mousedown" }), useRole(context, { role: "dialog" })]);
  return { refs, context, getFloatingProps };
}

function Frame({ kind, open, onClose, title, children, footer, headerExtra }: OverlayProps & { kind: "drawer" | "sheet" }) {
  const { refs, context, getFloatingProps } = useModal(open, onClose);
  if (!open) return null;
  return (
    <FloatingPortal>
      <FloatingOverlay className="pl-scrim" lockScroll />
      <FloatingFocusManager context={context} initialFocus={-1}>
        <div ref={refs.setFloating} className={`pl-${kind}`} aria-label={title} {...getFloatingProps()}>
          <div className="pl-ov__head">
            <h2 className="pl-ov__title">{title}</h2>
            {headerExtra}
            <IconButton icon="x" label="Close" onClick={onClose} />
          </div>
          <div className="pl-ov__body">{children}</div>
          {footer && <div className="pl-ov__foot">{footer}</div>}
        </div>
      </FloatingFocusManager>
    </FloatingPortal>
  );
}

/** Right-side panel for a single item. Full screen on phones. */
export const Drawer = (p: OverlayProps) => <Frame kind="drawer" {...p} />;
/** Small task dialog. Centered on desktop, bottom sheet on phones. */
export const Sheet = (p: OverlayProps) => <Frame kind="sheet" {...p} />;

/** Full-screen stage for a live view, such as a run in progress. The caller draws its own header. */
export function Stage({ open, onClose, label, children, className = "" }: { open: boolean; onClose: () => void; label: string; children: ReactNode; className?: string }) {
  const { refs, context, getFloatingProps } = useModal(open, onClose);
  if (!open) return null;
  return (
    <FloatingPortal>
      <FloatingOverlay className="pl-scrim pl-scrim--stage" lockScroll />
      <FloatingFocusManager context={context} initialFocus={-1}>
        <div ref={refs.setFloating} className={`pl-stage ${className}`} aria-label={label} {...getFloatingProps()}>
          {children}
        </div>
      </FloatingFocusManager>
    </FloatingPortal>
  );
}
