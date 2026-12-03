export default function CastList({ cast }) {
  if (!cast.length) return null;
  return (
    <div className="cast">
      <h3>Cast</h3>
      <ul className="cast__list">
        {cast.map((name) => (
          <li key={name}>{name}</li>
        ))}
      </ul>
    </div>
  );
}