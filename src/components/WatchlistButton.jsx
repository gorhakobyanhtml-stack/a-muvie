import { useUserData } from "../context/UserData.jsx";

export default function WatchlistButton({ id, variant = "icon" }) {
  const { watchlist, toggleWatchlist } = useUserData();
  const saved = watchlist.includes(id);
  const label = saved ? "Remove" : "Add in my list";

  if (variant === "full") {
    return (
      <button
        type="button"
        className={`btn wl-btn ${saved ? "btn--gold" : ""}`}
        onClick={() => toggleWatchlist(id)}
        aria-pressed={saved}
      >
        {saved ? "♥ In my list" : "♡ Add in my list"}
      </button>
    );
  }

  return (
    <button
      type="button"
      className={`heart ${saved ? "heart--on" : ""}`}
      onClick={() => toggleWatchlist(id)}
      aria-label={label}
      aria-pressed={saved}
      title={label}
    >
      {saved ? "♥" : "♡"}
    </button>
  );
}