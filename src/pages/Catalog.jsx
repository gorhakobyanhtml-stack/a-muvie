import { useMemo, useState } from "react";
import MovieCard from "../components/MovieCard.jsx";
import { movies, allGenres, isReleased } from "../data/movies.js";

export default function Catalog() {
  const [query, setQuery] = useState("");
  const [genre, setGenre] = useState("All");
  const [status, setStatus] = useState("all");

  const list = useMemo(
    () =>
      movies.filter((m) => {
        const okQuery = m.title.toLowerCase().includes(query.trim().toLowerCase());
        const okGenre = genre === "All" || m.genres.includes(genre);
        const okStatus =
          status === "all" || (status === "now" ? isReleased(m) : !isReleased(m));
        return okQuery && okGenre && okStatus;
      }),
    [query, genre, status]
  );

  return (
    <section className="section">
      <div className="section__head">
        <h2>All</h2>
      </div>

      <div className="filters">
        <input
          type="search"
          placeholder="Search…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          aria-label="Search"
        />
        <div className="chips" role="group" aria-label="Genre">
          {["All", ...allGenres].map((g) => (
            <button
              key={g}
              className={`chip ${genre === g ? "chip--on" : ""}`}
              onClick={() => setGenre(g)}
            >
              {g}
            </button>
          ))}
        </div>
        <div className="chips" role="group">
          {[
            ["all", "All"],
            ["now", "Now playing"],
            ["soon", "Coming soon"],
          ].map(([k, label]) => (
            <button
              key={k}
              className={`chip ${status === k ? "chip--on" : ""}`}
              onClick={() => setStatus(k)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {list.length ? (
        <div className="grid">
          {list.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      ) : (
        <p className="empty">No matches found.</p>
      )}
    </section>
  );
}
