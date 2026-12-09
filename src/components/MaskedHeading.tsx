import type { CSSProperties, ReactNode } from "react";

type MaskedHeadingProps = {
  lines: ReactNode[];
  className?: string;
  id?: string;
};

export default function MaskedHeading({ lines, className = "", id }: MaskedHeadingProps) {
  return (
    <h2 id={id} className={`display-heading ${className}`} data-reveal="lines">
      {lines.map((line, index) => (
        <span className="mask-line" key={index}>
          <span style={{ "--i": index } as CSSProperties}>{line}</span>
        </span>
      ))}
    </h2>
  );
}
