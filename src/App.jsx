import { useEffect } from "react";
import { Link, NavLink, Route, Routes, useLocation } from "react-router-dom";
import Home from "./pages/Home.jsx";
import Catalog from "./pages/Catalog.jsx";
import Movie from "./pages/Movie.jsx";
import Series from "./pages/Series.jsx";
import SeriesDetail from "./pages/SeriesDetail.jsx";
import Watchlist from "./pages/Watchlist.jsx";
import About from "./pages/About.jsx";
import Contact from "./pages/Contact.jsx";
import { useUserData } from "./context/UserData.jsx";

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => window.scrollTo(0, 0), [pathname]);
  return null;
}

const links = [
  ["/", "Main", true],
  ["/movies", "Movies"],
  ["/series", "TV Shows"],
  ["/about", "About us"],
  ["/contact", "Contact"],
];

export default function App() {
  const { watchlist } = useUserData();

  return (
    <>
      <ScrollToTop />
      <header className="header">
        <Link to="/" className="header__logo" aria-label="A-MUVIE — main">
          <img src="/logo.png" alt="A-MUVIE" />
        </Link>
        <nav className="header__nav">
          {links.map(([to, label, end]) => (
            <NavLink key={to} to={to} end={end}>
              {label}
            </NavLink>
          ))}
          <NavLink to="/watchlist">
            My list
            {watchlist.length > 0 && <span className="nav-count">{watchlist.length}</span>}
          </NavLink>
        </nav>
      </header>

      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/movies" element={<Catalog />} />
          <Route path="/movie/:id" element={<Movie />} />
          <Route path="/series" element={<Series />} />
          <Route path="/series/:id" element={<SeriesDetail />} />
          <Route path="/watchlist" element={<Watchlist />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Catalog />} />
        </Routes>
      </main>

      <footer className="footer">
        <img src="/logo.png" alt="" />
        <p>A-MUVIE — movie world</p>
        <nav className="footer__nav">
          {links.slice(1).map(([to, label]) => (
            <Link key={to} to={to}>
              {label}
            </Link>
          ))}
          <Link to="/watchlist">My list</Link>
        </nav>
      </footer>
    </>
  );
}