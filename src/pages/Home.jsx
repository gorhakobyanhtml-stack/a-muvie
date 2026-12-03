import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Poster from "../components/Poster.jsx";
import MovieCard from "../components/MovieCard.jsx";
import { movies, isReleased, formatDate } from "../data/movies.js";

const SLIDER_IDS = [
  "the-odyssey",
  "spider-man-brand-new-day",
  "obsession",
  "project-hail-mary",
  "mortal-kombat-2",
  "resident-evil",
];
const INTERVAL = 4000;

export default function Home() {
  const slides = SLIDER_IDS.map((id) => movies.find((m) => m.id === id)).filter(Boolean);
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % slides.length), INTERVAL);
    return () => clearInterval(t);
  }, [paused, slides.length]);

  const go = (i) => setIndex((i + slides.length) % slides.length);
  const hero = slides[index];

  const now = movies.filter(isReleased);
  const soon = movies.filter((m) => !isReleased(m));

  return (
    <>
      <section
        className="hero"
        style={{
          "--hero-glow": hero.colors[1],
          "--hero-base": hero.colors[0],
        }}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocus={() => setPaused(true)}
        onBlur={() => setPaused(false)}
        aria-roledescription="carousel"
      >
        <div className="hero__slide" key={hero.id}>
          <div className="hero__text">
            <h1>{hero.title}</h1>
            <p className="hero__facts">
              {formatDate(hero.date)} · {hero.director} · {hero.genres.join(", ")}
            </p>
            <p className="hero__desc">{hero.description}</p>
            <div className="hero__actions">
              <Link className="btn btn--gold" to={`/movie/${hero.id}`}>
                Show more
              </Link>
              <Link className="btn" to="/movies">
                All movies
              </Link>
            </div>
          </div>
          <div className="hero__poster">
            <Poster movie={hero} large />
          </div>
        </div>

        {slides.length > 1 && (
          <div className="hero__controls">
            <button className="hero__arrow" onClick={() => go(index - 1)} aria-label="Previous movie">
              ‹
            </button>
            <div className="hero__dots">
              {slides.map((s, i) => (
                <button
                  key={s.id}
                  className={`hero__dot ${i === index ? "hero__dot--on" : ""}`}
                  onClick={() => setIndex(i)}
                  aria-label={s.title}
                  aria-current={i === index}
                />
              ))}
            </div>
            <button className="hero__arrow" onClick={() => go(index + 1)} aria-label="Next movie">
              ›
            </button>
          </div>
        )}
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Now playing</h2>
          <Link to="/movies">Show more</Link>
        </div>
        <div className="grid">
          {now.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>COMING SOON</h2>
        </div>
        <div className="grid">
          {soon.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
      </section>
    </>
  );
}