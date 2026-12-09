import { useEffect, useRef } from "react";
import { navigation } from "../data/event";

type MenuSheetProps = {
  open: boolean;
  active: string;
  onClose: () => void;
  onRegister: () => void;
};

export default function MenuSheet({ open, active, onClose, onRegister }: MenuSheetProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.classList.add("is-locked");

    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key !== "Tab" || !panelRef.current) return;
      const focusable = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>("button, a[href]"),
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", keydown);
    return () => {
      document.removeEventListener("keydown", keydown);
      document.body.classList.remove("is-locked");
      previous?.focus();
    };
  }, [onClose, open]);

  if (!open) return null;

  return (
    <div className="menu-backdrop" onMouseDown={onClose}>
      <div
        ref={panelRef}
        className="menu-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby="menu-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="menu-sheet__top">
          <div>
            <span className="mono">EDITOR / NAVIGATION</span>
            <h2 id="menu-title">Jump to scene</h2>
          </div>
          <button ref={closeRef} className="icon-button" onClick={onClose} aria-label="Close menu">
            <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav className="menu-tracks" aria-label="Page sections">
          {navigation.map((item) => {
            const id = item.href.slice(1);
            return (
              <a
                key={item.href}
                className={`menu-clip ${active === id ? "is-active" : ""}`}
                href={item.href}
                aria-current={active === id ? "location" : undefined}
                onClick={onClose}
              >
                <span className="mono">{item.time}</span>
                <strong>{item.label}</strong>
                <span aria-hidden="true">↘</span>
              </a>
            );
          })}
          <button
            className="menu-clip menu-clip--register"
            onClick={() => {
              onClose();
              window.setTimeout(onRegister, 0);
            }}
          >
            <span className="mono">ACTION</span>
            <strong>Register your crew</strong>
            <span aria-hidden="true">↗</span>
          </button>
        </nav>
      </div>
    </div>
  );
}
