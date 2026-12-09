import { useEffect, useState } from "react";

const INTRO_KEY = "kalpdrishya:intro-seen:v1";

type IntroLoaderProps = {
  reduced: boolean;
  stills: string[];
  onComplete: () => void;
};

export default function IntroLoader({ reduced, stills, onComplete }: IntroLoaderProps) {
  const [seen] = useState(() => localStorage.getItem(INTRO_KEY) === "true");
  const words = seen ? ["कALPDRISHYA"] : ["WRITE", "SHOOT", "EDIT"];
  const [index, setIndex] = useState(0);

  useEffect(() => {
    document.body.classList.add("is-locked");
    const duration = reduced || seen ? 650 : 1250;
    const timer = window.setTimeout(() => {
      if (index < words.length - 1) {
        setIndex((current) => current + 1);
      } else {
        localStorage.setItem(INTRO_KEY, "true");
        document.body.classList.remove("is-locked");
        onComplete();
      }
    }, duration);

    return () => {
      window.clearTimeout(timer);
      document.body.classList.remove("is-locked");
    };
  }, [index, onComplete, reduced, seen, words.length]);

  const skip = () => {
    localStorage.setItem(INTRO_KEY, "true");
    document.body.classList.remove("is-locked");
    onComplete();
  };

  return (
    <div className="intro" role="dialog" aria-label="Kalpdrishya introduction">
      {!seen && (
        <span
          key={`still-${index}`}
          className="intro__still"
          style={{ backgroundImage: `url(${stills[index % stills.length]})` }}
          aria-hidden="true"
        />
      )}
      <div className="intro__counter mono">
        <span className="rec">● REC</span>
        <span>
          REEL 0{index + 1} / 0{words.length}
        </span>
      </div>
      <div className="intro__frame">
        <span className="intro__word" key={words[index]}>
          {words[index]}
        </span>
      </div>
      <div className="intro__track" aria-hidden="true">
        <span style={{ width: `${((index + 1) / words.length) * 100}%` }} />
      </div>
      <button className="text-button intro__skip" onClick={skip}>
        Skip intro <span aria-hidden="true">↗</span>
      </button>
    </div>
  );
}
