import { Link, useParams } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import VideoSlot from "../components/VideoSlot.jsx";
import MovieCard from "../components/MovieCard.jsx";
import WatchlistButton from "../components/WatchlistButton.jsx";
import StarRating from "../components/StarRating.jsx";
import CastList from "../components/CastList.jsx";
import { series } from "../data/series.js";
import { formatDate, isReleased } from "../data/movies.js";
import { getDetails } from "../data/details.js";

export default function SeriesDetail() {
  const { id } = useParams();
  const show = series.find((s) => s.id === id);

  if (!show) {
    return (
      <section className="section">
        <h2>Not maches found</h2>
        <p className="empty">Wrond Title</p>
        <Link className="btn btn--gold" to="/series">
          Go back
        </Link>
      </section>
    );
  }

  const { cast, runtime } = getDetails(show.id);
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
              {isReleased(show) ? "Now Playing" : "Coming Soon"}
            </span>
            {[show.season, formatDate(show.date)].filter(Boolean).join(" · ")}
          </p>
          <dl className="detail__facts">
            <dt>Directed by</dt>
            <dd>{show.director}</dd>
            <dt>Genre</dt>
            <dd>{show.genres.join(", ")}</dd>
            {runtime && (
              <>
                <dt>Episodes</dt>
                <dd>{runtime}</dd>
              </>
            )}
          </dl>

          <div className="detail__actions">
            <WatchlistButton id={show.id} variant="full" />
            <StarRating id={show.id} />
          </div>

          <p className="detail__desc">{show.description}</p>
          <CastList cast={cast} />
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Olay</h2>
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