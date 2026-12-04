export default function GenreFilter({ genres, selected, onSelect }) {
  return (
    <nav className="genre-filter" aria-label="Filter by genre">
      {genres.map((genre) => (
        <button
          key={genre}
          type="button"
          className={`filter-btn ${genre === selected ? "active" : ""}`}
          aria-pressed={genre === selected}
          onClick={() => onSelect(genre)}
        >
          {genre}
        </button>
      ))}
    </nav>
  );
}
