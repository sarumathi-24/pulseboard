function MovieCard({ movie, isSaved, onToggleShortlist }) {
  return (
    <article className="movie-card">
      <img className="movie-poster" src={movie.imageUrl} alt={movie.title} />

      <div>
        <p className="tag">{movie.mood}</p>
        <h3>{movie.title}</h3>
        <p>{movie.description}</p>
      </div>

      <div className="movie-meta">
        <span>{movie.runtime}</span>
        <span>{movie.rating}</span>
        <span>{movie.language}</span>
        <span>{movie.year}</span>
      </div>

      <button
        type="button"
        className={isSaved ? 'saved-button' : ''}
        onClick={() => onToggleShortlist(movie.id)}
      >
        {isSaved ? 'Remove' : 'Shortlist'}
      </button>
    </article>
  )
}

export default MovieCard
