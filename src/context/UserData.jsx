import { createContext, useCallback, useContext, useEffect, useState } from "react";

const STORAGE_KEY = "amuvie:user";
const UserDataContext = createContext(null);

function load() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const d = JSON.parse(raw);
      return {
        watchlist: Array.isArray(d.watchlist) ? d.watchlist : [],
        ratings: d.ratings && typeof d.ratings === "object" ? d.ratings : {},
      };
    }
  } catch {
  }
  return { watchlist: [], ratings: {} };
}

export function UserDataProvider({ children }) {
  const [data, setData] = useState(load);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
    }
  }, [data]);

  const toggleWatchlist = useCallback(
    (id) =>
      setData((d) => ({
        ...d,
        watchlist: d.watchlist.includes(id)
          ? d.watchlist.filter((x) => x !== id)
          : [...d.watchlist, id],
      })),
    []
  );

  const setRating = useCallback(
    (id, value) =>
      setData((d) => {
        const ratings = { ...d.ratings };
        if (!value || ratings[id] === value) delete ratings[id];
        else ratings[id] = value;
        return { ...d, ratings };
      }),
    []
  );

  return (
    <UserDataContext.Provider
      value={{ watchlist: data.watchlist, ratings: data.ratings, toggleWatchlist, setRating }}
    >
      {children}
    </UserDataContext.Provider>
  );
}

export const useUserData = () => useContext(UserDataContext);