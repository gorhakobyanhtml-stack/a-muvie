import { Link } from "react-router-dom";
import Poster from "./Poster.jsx";
import WatchlistButton from "./WatchlistButton.jsx";
import { formatDate, isReleased } from "../data/movies.js";

export default function MovieCard({ movie }) {
  const released = isReleased(movie);
  const base = movie.kind === "series" ? "series" : "movie";
  return (
    <div className="card-wrap">
      <Link to={`/${base}/${movie.id}`} className="card">
        <Poster movie={movie} />
        <div className="card__body">
          <h3>{movie.title}</h3>
          <p className="card__sub">
            <span className={`badge ${released ? "badge--on" : ""}`}>
              {released ? "Now playing" : "Coming soon"}
            </span>
            {movie.season ? movie.season : formatDate(movie.date)}
          </p>
        </div>
      </Link>
      <WatchlistButton id={movie.id} />
    </div>
  );
}