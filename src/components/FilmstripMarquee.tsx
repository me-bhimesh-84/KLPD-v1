type FilmstripMarqueeProps = {
  items: string[];
  tone?: "yellow" | "magenta";
  reverse?: boolean;
};

export default function FilmstripMarquee({
  items,
  tone = "yellow",
  reverse = false,
}: FilmstripMarqueeProps) {
  const sequence = [...items, ...items, ...items];
  return (
    <div
      className={`filmstrip filmstrip--${tone} ${reverse ? "filmstrip--reverse" : ""}`}
      aria-hidden="true"
    >
      <div className="filmstrip__track">
        {[0, 1].map((copy) => (
          <div className="filmstrip__group" key={copy}>
            {sequence.map((item, index) => (
              <span key={`${item}-${index}`}>
                {item}
                <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
