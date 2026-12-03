import { Link } from "react-router-dom";

const values = [
  {
    title: "New releases",
    text: "We keep track of this year’s most anticipated films and series, so you don’t miss a thing.",
  },
  {
    title: "Descriptions",
    text: "For each film and series, we write a short description—without spoilers.",
  },
  {
    title: "Easy search",
    text: "Filters by genre and status, so you can find what you’re looking for in just a few seconds.",
  },
];

export default function About() {
  return (
    <>
      <section className="page-head">
        <h1>About Us</h1>
        <p>
          A-MUVIE is a platform created for cinema lovers, where new films and series are gathered in one place.
        </p>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>What we do</h2>
        </div>
        <div className="about-grid">
          {values.map((v) => (
            <article key={v.title} className="about-card">
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section__head">
          <h2>Our Story</h2>
        </div>
        <div className="prose">
          <p>
            The idea was simple: to create a website that presents cinema in a beautiful, accessible way—and in Armenian.
             The golden "A" and the film strip in the logo are symbols of our love for cinema.
          </p>
          <p>
            We continue to grow by adding new films, series, and features.
            If you have a suggestion or would like us to add a specific film, please write to us.
          </p>
        </div>
      </section>
    </>
  );
}