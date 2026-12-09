import { useEffect, useRef } from "react";

const pad = (value: number) => String(value).padStart(2, "0");

export default function Timecode({ running }: { running: boolean }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!running) return;
    const start = performance.now();
    let raf = 0;
    let lastFrame = -1;
    const tick = (now: number) => {
      const frames = Math.floor((now - start) / (1000 / 24));
      if (frames !== lastFrame && ref.current) {
        lastFrame = frames;
        const seconds = Math.floor(frames / 24);
        ref.current.textContent = `${pad(Math.floor(seconds / 3600))}:${pad(Math.floor(seconds / 60) % 60)}:${pad(seconds % 60)}:${pad(frames % 24)}`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [running]);

  return (
    <span ref={ref} className="timecode">
      00:00:00:00
    </span>
  );
}
