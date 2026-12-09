import { useEffect, useRef, useState } from "react";
import { milestones } from "../data/event";

type HoursStoryProps = {
  reduced: boolean;
};

export default function HoursStory({ reduced }: HoursStoryProps) {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const scene = sceneRef.current;
    if (!scene) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = scene.getBoundingClientRect();
      const distance = Math.max(scene.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      scene.style.setProperty("--hours-progress", String(progress));
      setActive(Math.min(milestones.length - 1, Math.floor(progress * milestones.length)));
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
    <div ref={sceneRef} className="hours-scene">
      <div className="hours-scene__sticky">
        <div className="hours-visual" aria-hidden="true">
          <span className="hours-visual__seven">7</span>
          <svg viewBox="0 0 300 480">
            <path d="M30 28 C260 45 52 124 244 163 S44 269 231 300 118 412 267 451" />
          </svg>
          <span className="hours-visual__two">2</span>
          <span className="hours-visual__scissors">✂</span>
        </div>
        <div className="hours-content">
          <div className="hours-content__counter">
            <span className="mono">HOUR</span>
            <strong>{milestones[active].hour}</strong>
            <span>/ 72</span>
          </div>
          <div className="milestone-list">
            {milestones.map((milestone, index) => (
              <article className={active === index ? "is-active" : ""} key={milestone.hour}>
                <span className="mono">{milestone.hour}:00</span>
                <div>
                  <h3>{milestone.label}</h3>
                  <p>{milestone.detail}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
