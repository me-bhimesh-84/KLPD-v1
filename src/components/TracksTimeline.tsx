import { useEffect, useRef, useState } from "react";
import { tracks } from "../data/event";

type TracksTimelineProps = {
  reduced: boolean;
};

export default function TracksTimeline({ reduced }: TracksTimelineProps) {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (reduced) return;
    const section = sectionRef.current;
    if (!section) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const distance = Math.max(section.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / distance));
      section.style.setProperty("--track-progress", String(progress));
      setActive(Math.min(tracks.length - 1, Math.floor(progress * tracks.length)));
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
    <div ref={sectionRef} className="tracks-scene">
      <div className="tracks-scene__sticky">
        <div className="timeline-ruler mono" aria-hidden="true">
          <span>00:00:00</span>
          <span>00:18:00</span>
          <span>00:36:00</span>
          <span>00:54:00</span>
          <span>01:12:00</span>
        </div>
        <div className="timeline">
          <span className="timeline__playhead" aria-hidden="true" />
          {tracks.map((track, index) => (
            <article
              key={track.name}
              className={`track-card track-card--${track.accent} ${active === index ? "is-active" : ""}`}
            >
              <div className="track-card__top mono">
                <span>CLIP {track.number}</span>
                <span>{track.discipline}</span>
              </div>
              <div className="track-card__body">
                <span className="track-card__mark" aria-hidden="true">
                  {track.mark}
                </span>
                <div>
                  <h3>{track.name}</h3>
                  <p>{track.description}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="tracks-scene__closing">
          One crew. <span>Many superpowers.</span>
        </p>
      </div>
    </div>
  );
}
