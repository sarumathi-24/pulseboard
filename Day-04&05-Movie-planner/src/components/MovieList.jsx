import EmptyState from './EmptyState'
import MovieCard from './MovieCard'

function MovieList({ movies, shortlist, onToggleShortlist }) {
  return (
    <section className="movie-section">
      <div className="section-heading">
        <h2>Browse movies</h2>
        <p>{movies.length} {movies.length === 1 ? 'movie' : 'movies'} selected</p>
      </div>

      {movies.length === 0 ? (
        <EmptyState
          title="No movies found"
          message="Try a different search word or choose All moods."
        />
      ) : (
        <div className="movie-list">
          {movies.map((movie) => (
            <MovieCard
              key={movie.id}
              movie={movie}
              isSaved={shortlist.includes(movie.id)}
              onToggleShortlist={onToggleShortlist}
            />
          ))}
        </div>
      )}
    </section>
  )
}

export default MovieList
