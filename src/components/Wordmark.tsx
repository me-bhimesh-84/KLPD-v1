import { useEffect, useRef } from "react";
import type { SVGProps } from "react";

type WordmarkPart = { text: string; devanagari?: boolean };

type WordmarkProps = {
  id: string;
  parts: WordmarkPart[];
  image: string;
  fontSize: number;
  height: number;
  reduced: boolean;
  play?: boolean;
  playInView?: boolean;
};

const WIDTH = 1000;
const BLEED = 16;
const SLATS = 7;

export default function Wordmark({
  id,
  parts,
  image,
  fontSize,
  height,
  reduced,
  play = false,
  playInView = false,
}: WordmarkProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const played = useRef(false);
  const full = WIDTH + BLEED * 2;
  const slatHeight = height / SLATS;

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || reduced || played.current) return;
    const run = () => {
      if (played.current) return;
      played.current = true;
      svg.querySelectorAll<SVGAnimationElement>("animate").forEach((animation) => {
        animation.beginElementAt(Number(animation.dataset.delay ?? 0));
      });
    };
    if (play) {
      run();
      return;
    }
    if (!playInView) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        run();
        observer.disconnect();
      },
      { threshold: 0.35 },
    );
    observer.observe(svg);
    return () => observer.disconnect();
  }, [play, playInView, reduced]);

  // textLength stretches the lettering to exactly fill the viewBox width.
  const renderText = (props: SVGProps<SVGTextElement> = {}) => (
    <text
      x="0"
      y={height - 10}
      textLength={WIDTH}
      lengthAdjust="spacingAndGlyphs"
      fontSize={fontSize}
      {...props}
    >
      {parts.map((part) => (
        <tspan key={part.text} className={part.devanagari ? "wordmark__deva" : undefined}>
          {part.text}
        </tspan>
      ))}
    </text>
  );

  return (
    <svg
      ref={svgRef}
      className="wordmark"
      viewBox={`${-BLEED} 0 ${full} ${height}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={`${id}-clip`}>{renderText()}</clipPath>
        <mask
          id={`${id}-reveal`}
          maskUnits="userSpaceOnUse"
          x={-BLEED}
          y={-20}
          width={full}
          height={height + 40}
        >
          {Array.from({ length: SLATS }, (_, index) => {
            const fromRight = index % 2 === 1;
            const delay = (0.1 + index * 0.07).toFixed(2);
            const timing = {
              dur: "0.9s",
              begin: "indefinite",
              fill: "freeze" as const,
              calcMode: "spline" as const,
              keyTimes: "0;1",
              keySplines: "0.77 0 0.18 1",
              "data-delay": delay,
            };
            return (
              <rect
                key={index}
                x={reduced || !fromRight ? -BLEED : WIDTH + BLEED}
                y={index * slatHeight - 0.5}
                width={reduced ? full : 0}
                height={slatHeight + 1}
                fill="#fff"
              >
                {!reduced && <animate attributeName="width" from="0" to={full} {...timing} />}
                {!reduced && fromRight && (
                  <animate attributeName="x" from={WIDTH + BLEED} to={-BLEED} {...timing} />
                )}
              </rect>
            );
          })}
        </mask>
        <pattern
          id={`${id}-dots`}
          width="9"
          height="9"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(45)"
        >
          <circle cx="4.5" cy="4.5" r="1.7" fill="#140b2e" />
        </pattern>
        <linearGradient id={`${id}-tint`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff27a" />
          <stop offset="0.55" stopColor="#ffe21f" />
          <stop offset="1" stopColor="#ff8fca" />
        </linearGradient>
        <linearGradient id={`${id}-sweep`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.5" stopColor="#fff" stopOpacity="0.9" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </linearGradient>
      </defs>

      {renderText({ className: "wordmark__ghost" })}
      <g mask={`url(#${id}-reveal)`}>
        {renderText({ className: "wordmark__shadow wordmark__shadow--cyan" })}
        {renderText({ className: "wordmark__shadow wordmark__shadow--magenta" })}
        <g clipPath={`url(#${id}-clip)`}>
          <rect x={-BLEED} y="0" width={full} height={height} fill={`url(#${id}-tint)`} />
          <image
            className="wordmark__image"
            href={image}
            x={-80}
            y={-height * 0.6}
            width={WIDTH + 160}
            height={height * 2.2}
            preserveAspectRatio="xMidYMid slice"
          />
          <rect
            x={-BLEED}
            y="0"
            width={full}
            height={height}
            fill={`url(#${id}-dots)`}
            opacity="0.3"
          />
          <rect
            className="wordmark__sweep"
            x={-340}
            y="0"
            width="260"
            height={height}
            fill={`url(#${id}-sweep)`}
          />
        </g>
      </g>
    </svg>
  );
}
