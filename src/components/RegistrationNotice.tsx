import { useEffect, useRef } from "react";

type RegistrationNoticeProps = {
  open: boolean;
  onClose: () => void;
};

export default function RegistrationNotice({ open, onClose }: RegistrationNoticeProps) {
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    document.body.classList.add("is-locked");

    const keydown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "Tab") {
        event.preventDefault();
        closeRef.current?.focus();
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
    <div className="modal-backdrop" onMouseDown={onClose}>
      <div
        ref={dialogRef}
        className="registration-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="registration-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <span className="registration-modal__time mono">00:00:READY</span>
        <p className="eyebrow">Prototype mode</p>
        <h2 id="registration-title">Your crew is almost on the call sheet.</h2>
        <p>
          The official registration form is still being prepared. This prototype is ready for the
          real Google Form URL when registration opens.
        </p>
        <button ref={closeRef} className="button button--yellow" onClick={onClose}>
          Back to the film
        </button>
      </div>
    </div>
  );
}
