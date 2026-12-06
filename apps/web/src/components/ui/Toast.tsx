import { Toaster as Sonner, toast as sonner } from "sonner";

/** Toasts. Mount <Toaster /> once; call toast() anywhere. Styled with theme tokens. */
export function Toaster() {
  return (
    <Sonner
      position="bottom-center"
      offset={88}
      toastOptions={{
        duration: 5000,
        style: { background: "var(--surface)", color: "var(--text)", border: "0", boxShadow: "var(--shadow-pop)", fontFamily: "var(--font-sans)" },
      }}
    />
  );
}

export function toast(message: string, opts: { undo?: () => void; action?: { label: string; onClick: () => void }; error?: boolean } = {}) {
  const fn = opts.error ? sonner.error : sonner;
  const action = opts.undo ? { label: "Undo", onClick: opts.undo } : opts.action;
  return fn(message, action ? { action } : undefined);
}
