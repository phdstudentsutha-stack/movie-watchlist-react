import MovieCard from "./MovieCard.jsx";

export default function MovieList({ movies, watchlist, onAdd }) {
  if (movies.length === 0) {
    return <p className="empty">No movies found</p>;
  }

  return (
    <section className="movie-grid">
      {movies.map((movie) => (
        <MovieCard
          key={movie.id}
          title={movie.title}
          genre={movie.genre}
          year={movie.year}
          rating={movie.rating}
          isAdded={watchlist.some((m) => m.id === movie.id)}
          onAdd={() => onAdd(movie)}
        />
      ))}
    </section>
  );
}
