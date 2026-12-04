export default function MovieCard({ title, genre, year, rating, isAdded, onAdd }) {
  return (
    <article className="movie-card">
      <span className="genre-tag">{genre}</span>
      <h3 className="movie-title">{title}</h3>
      <p className="movie-meta">
        <span>{year}</span>
        <span className="rating">⭐ {rating}</span>
      </p>
      <button type="button" className="btn" onClick={onAdd} disabled={isAdded}>
        {isAdded ? "Added" : "Add to Watchlist"}
      </button>
    </article>
  );
}
