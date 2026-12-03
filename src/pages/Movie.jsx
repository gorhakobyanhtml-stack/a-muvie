import { Link, useParams } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import VideoSlot from "../components/VideoSlot.jsx";
import MovieCard from "../components/MovieCard.jsx";
import WatchlistButton from "../components/WatchlistButton.jsx";
import StarRating from "../components/StarRating.jsx";
import CastList from "../components/CastList.jsx";
import { movies, formatDate, isReleased } from "../data/movies.js";
import { getDetails } from "../data/details.js";

export default function Movie() {
  const { id } = useParams();
  const movie = movies.find((m) => m.id === id);

  if (!movie) {
    return (
      <section className="section">
        <h2>Movie is not found</h2>
        <p className="empty">Այս հասցեով ֆիլմ չկա։</p>
        <Link className="btn btn--gold" to="/movies">
          Go back
        </Link>
      </section>
    );
  }

  const { cast, runtime } = getDetails(movie.id);
  const similar = movies
    .filter((m) => m.id !== movie.id && m.genres.some((g) => movie.genres.includes(g)))
    .slice(0, 4);

  return (
    <>
      <section className="detail">
        <div className="detail__poster">
          <Poster movie={movie} large />
        </div>
        <div className="detail__info">
          <h1>{movie.title}</h1>
          <p className="detail__row">
            <span className={`badge ${isReleased(movie) ? "badge--on" : ""}`}>
              {isReleased(movie) ? "Naw playing" : "Coming soon"}
            </span>
            {formatDate(movie.date)}
          </p>
          <dl className="detail__facts">
            <dt>Directed by</dt>
            <dd>{movie.director}</dd>
            <dt>Genre</dt>
            <dd>{movie.genres.join(", ")}</dd>
            {runtime && (
              <>
                <dt>Duration</dt>
                <dd>{runtime}</dd>
              </>
            )}
          </dl>

          <div className="detail__actions">
            <WatchlistButton id={movie.id} variant="full" />
            <StarRating id={movie.id} />
          </div>

          <p className="detail__desc">{movie.description}</p>
          <CastList cast={cast} />
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Play</h2>
        </div>
        <VideoSlot movie={movie} />
      </section>

      {similar.length > 0 && (
        <section className="section">
          <div className="section__head">
            <h2>Similar Movies You May Like</h2>
          </div>
          <div className="grid">
            {similar.map((m) => (
              <MovieCard key={m.id} movie={m} />
            ))}
          </div>
        </section>
      )}
    </>
  );
}