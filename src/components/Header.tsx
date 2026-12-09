type HeaderProps = {
  reduced: boolean;
  sound: boolean;
  onToggleMotion: () => void;
  onToggleSound: () => void;
  onMenu: () => void;
};

export default function Header({
  reduced,
  sound,
  onToggleMotion,
  onToggleSound,
  onMenu,
}: HeaderProps) {
  return (
    <header className="site-header">
      <a href="#home" className="site-header__brand" aria-label="Kalpdrishya home">
        <span className="site-header__brand-mark">क</span>
        <span>
          KALPDRISHYA <small>S02</small>
        </span>
      </a>
      <div className="site-header__actions">
        <button
          className={`utility-button ${sound ? "is-active" : ""}`}
          onClick={onToggleSound}
          aria-pressed={sound}
          title="Toggle interface sound"
        >
          <span aria-hidden="true">{sound ? "◖))" : "◖×"}</span>
          <span className="utility-button__label">Sound</span>
        </button>
        <button
          className={`utility-button ${reduced ? "is-active" : ""}`}
          onClick={onToggleMotion}
          aria-pressed={reduced}
          title="Toggle reduced motion"
        >
          <span aria-hidden="true">◉</span>
          <span className="utility-button__label">Motion</span>
        </button>
        <button className="menu-button" onClick={onMenu}>
          Menu <span aria-hidden="true">＝</span>
        </button>
      </div>
    </header>
  );
}
