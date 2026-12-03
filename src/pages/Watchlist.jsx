import { Link } from "react-router-dom";
import MovieCard from "../components/MovieCard.jsx";
import { useUserData } from "../context/UserData.jsx";
import { movies } from "../data/movies.js";
import { series } from "../data/series.js";

export default function Watchlist() {
  const { watchlist } = useUserData();
  const all = [...movies, ...series];
  const items = watchlist.map((id) => all.find((m) => m.id === id)).filter(Boolean);

  return (
    <section className="section">
      <div className="section__head">
        <h2>My list</h2>
      </div>

      {items.length ? (
        <div className="grid">
          {items.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      ) : (
        <>
          <p className="empty">
            List is empty
          </p>
          <Link className="btn btn--gold" to="/movies">
            Show movies
          </Link>
        </>
      )}
    </section>
  );
}