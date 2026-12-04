import { useEffect, useState } from "react";
import axios from "axios";
import GenreFilter from "./components/GenreFilter.jsx";
import MovieList from "./components/MovieList.jsx";
import Watchlist from "./components/Watchlist.jsx";
import Spinner from "./components/Spinner.jsx";

const GENRES = ["All", "Action", "Comedy", "Drama", "Sci-Fi", "Thriller", "Animation", "Horror"];
const MOVIES_URL = `${import.meta.env.BASE_URL}movies.json`;

export default function App() {
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [watchlist, setWatchlist] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState("All");

  // Fetch movies once when the app loads.
  useEffect(() => {
    let cancelled = false;

    axios
      .get(MOVIES_URL)
      .then((response) => {
        if (!cancelled) setMovies(response.data);
      })
      .catch(() => {
        if (!cancelled) setError("Could not load movies. Please try again later.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Add a movie only if it is not already in the watchlist.
  const addToWatchlist = (movie) => {
    setWatchlist((current) =>
      current.some((m) => m.id === movie.id) ? current : [...current, movie]
    );
  };

  const removeFromWatchlist = (id) => {
    setWatchlist((current) => current.filter((m) => m.id !== id));
  };

  // Derived value — computed from state, so it is not stored in state.
  const filteredMovies =
    selectedGenre === "All" ? movies : movies.filter((m) => m.genre === selectedGenre);

  return (
    <div className="app">
      <header className="header">
        <h1>🎬 Movie Watchlist</h1>
        <p>Browse movies and build your own watchlist.</p>
      </header>

      <div className="layout">
        <main>
          {loading && <Spinner />}
          {error && <p className="error">{error}</p>}

          {!loading && !error && (
            <>
              <GenreFilter genres={GENRES} selected={selectedGenre} onSelect={setSelectedGenre} />
              <MovieList
                movies={filteredMovies}
                watchlist={watchlist}
                onAdd={addToWatchlist}
              />
            </>
          )}
        </main>

        <Watchlist movies={watchlist} onRemove={removeFromWatchlist} />
      </div>
    </div>
  );
}
