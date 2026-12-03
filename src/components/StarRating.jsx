import { useState } from "react";
import { useUserData } from "../context/UserData.jsx";

export default function StarRating({ id }) {
  const { ratings, setRating } = useUserData();
  const [hover, setHover] = useState(0);
  const value = ratings[id] || 0;
  const shown = hover || value;

  return (
    <div className="stars" role="group" aria-label="Գնահատական" onMouseLeave={() => setHover(0)}>
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          className={`star ${n <= shown ? "star--on" : ""}`}
          onMouseEnter={() => setHover(n)}
          onClick={() => setRating(id, n)}
          aria-label={`${n} աստղ`}
          aria-pressed={n === value}
        >
          ★
        </button>
      ))}
      <span className="stars__text">
        {value ? `Քո գնահատականը՝ ${value}/5` : "Դեռ չես գնահատել"}
      </span>
    </div>
  );
}