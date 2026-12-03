import { useState } from "react";

export default function Poster({ movie, large = false }) {
  const [failed, setFailed] = useState(false);
  const [c1, c2] = movie.colors;
  const src = `${import.meta.env.BASE_URL}posters/${movie.id}.jpg`;
  const year = String(movie.date || "").slice(0, 4);

  return (
    <div className={`poster ${large ? "poster--large" : ""}`}>
      {!failed ? (
        <img
          src={src}
          alt={`${movie.title} — poster`}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      ) : (
        <div
          className="poster__art"
          style={{ background: `linear-gradient(160deg, ${c1}, ${c2})` }}
          role="img"
          aria-label={`${movie.title} — poster`}
        >
          <span className="poster__glow" style={{ background: c2 }} />
          <span className="poster__title">{movie.title}</span>
          {year && <span className="poster__meta">{year}</span>}
        </div>
      )}
    </div>
  );
}