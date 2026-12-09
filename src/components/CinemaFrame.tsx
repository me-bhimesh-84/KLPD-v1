import { useEffect, useRef } from "react";

type CinemaFrameProps = {
  image: string;
  reduced: boolean;
};

export default function CinemaFrame({ image, reduced }: CinemaFrameProps) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (reduced) {
      element.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = element.getBoundingClientRect();
      const viewport = window.innerHeight;
      const progress = (viewport - rect.top) / (viewport * 0.85 + rect.height * 0.3);
      element.style.setProperty("--p", Math.min(1, Math.max(0, progress)).toFixed(4));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <figure ref={ref} className="cinema-frame">
      <div className="cinema-frame__mask">
        <img
          src={image}
          alt="A filmmaker framing a shot through a cinema camera under neon light"
          loading="lazy"
        />
      </div>
      <div className="cinema-frame__hud mono" aria-hidden="true">
        <span>Scene 01</span>
        <span className="rec">● REC</span>
        <span>Take 03</span>
        <span>2.39 : 1</span>
      </div>
      <figcaption className="mono">Scene 01 — the idea finds its frame</figcaption>
    </figure>
  );
}
