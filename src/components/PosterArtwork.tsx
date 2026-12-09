export default function PosterArtwork() {
  return (
    <div className="poster-art" aria-hidden="true">
      <div className="poster-art__orb" />
      <div className="poster-art__film">
        {Array.from({ length: 7 }).map((_, index) => (
          <span key={index} />
        ))}
      </div>
      <svg className="poster-art__wave" viewBox="0 0 400 160">
        <path d="M5 82 C35 82 30 18 62 18 S91 142 122 142 153 47 184 47 214 115 244 115 275 27 307 27 336 82 395 82" />
      </svg>
      <div className="poster-art__camera">
        <span className="poster-art__lens" />
        <span className="poster-art__handle" />
      </div>
      <div className="poster-art__person poster-art__person--one">
        <span className="poster-art__head" />
        <span className="poster-art__body" />
      </div>
      <div className="poster-art__person poster-art__person--two">
        <span className="poster-art__head" />
        <span className="poster-art__body" />
      </div>
      <span className="poster-art__spark poster-art__spark--one">✦</span>
      <span className="poster-art__spark poster-art__spark--two">✦</span>
      <span className="poster-art__stamp">REC ●</span>
    </div>
  );
}
