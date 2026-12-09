import { useEffect, useRef } from "react";

type HalftoneFieldProps = {
  reduced: boolean;
};

export default function HalftoneField({ reduced }: HalftoneFieldProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reduced) return;
    const element = ref.current;
    if (!element) return;

    const move = (event: PointerEvent) => {
      const rect = element.getBoundingClientRect();
      element.style.setProperty("--pointer-x", `${event.clientX - rect.left}px`);
      element.style.setProperty("--pointer-y", `${event.clientY - rect.top}px`);
    };
    element.addEventListener("pointermove", move, { passive: true });
    return () => element.removeEventListener("pointermove", move);
  }, [reduced]);

  return <div ref={ref} className="halftone-field" aria-hidden="true" />;
}
