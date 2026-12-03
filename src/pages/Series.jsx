import { useMemo, useState } from "react";
import MovieCard from "../components/MovieCard.jsx";
import { series, allSeriesGenres } from "../data/series.js";

export default function Series() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");

  const list = useMemo(
    () =>
      series.filter(
        (s) =>
          s.title.toLowerCase().includes(query.trim().toLowerCase()) &&
          (genre === "All" || s.genres.includes(genre))
      ),
    [query, genre]
  );

  return (
    <section className="section">
      <div className="section__head">
        <h2>TV Shows</h2>
      </div>

      <div className="filters">
        <input
          type="search"
          placeholder="Search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search"
        />
        <div className="chips" role="group" aria-label="Genre">
          {["All", ...allSeriesGenres].map((g) => (
            <button
              key={g}
              className={`chip ${genre === g ? "chip--on" : ""}`}
              onClick={() => setGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>
      </div>

      {list.length ? (
        <div className="grid">
          {list.map((s) => (
            <MovieCard key={s.id} movie={s} />
          ))}
        </div>
      ) : (
        <p className="empty">No matches found.</p>
      )}
    </section>
  );
}