import { Link, useParams } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import VideoSlot from "../components/VideoSlot.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { series } from "../data/series.js";
import { formatDate, isReleased } from "../data/movies.js";

export default function SeriesDetail() {
  const { id } = useParams();
  const show = series.find((s) => s.id === id);

  if (!show) {
    return (
      <section className="section">
        <h2>No matches found.</h2>
        <p className="empty">Wrond title</p>
        <Link className="btn btn--gold" to="/series">
          Go back
        </Link>
      </section>
    );
  }

  const similar = series
    .filter((s) => s.id !== show.id && s.genres.some((g) => show.genres.includes(g)))
    .slice(0, 4);

  return (
    <>
      <section className="detail">
        <div className="detail__poster">
          <Poster movie={show} large />
        </div>
        <div className="detail__info">
          <h1>{show.title}</h1>
          <p className="detail__row">
            <span className={`badge ${isReleased(show) ? "badge--on" : ""}`}>
              {isReleased(show) ? "Now playing" : "Coming soon"}
            </span>
            {show.season} · {formatDate(show.date)}
          </p>
          <dl className="detail__facts">
            <dt>Derected by</dt>
            <dd>{show.director}</dd>
            <dt>Genre</dt>
            <dd>{show.genres.join(", ")}</dd>
          </dl>
          <p className="detail__desc">{show.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Play</h2>
        </div>
        <VideoSlot movie={show} />
      </section>

      {similar.length > 0 && (
        <section className="section">
          <div className="section__head">
            <h2>Similar TV Shows You May Like</h2>
          </div>
          <div className="grid">
            {similar.map((s) => (
              <MovieCard key={s.id} movie={s} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}