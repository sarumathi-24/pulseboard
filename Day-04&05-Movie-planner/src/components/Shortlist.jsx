import EmptyState from './EmptyState'

function Shortlist({ movies, onRemoveMovie, onClearShortlist }) {
  return (
    <aside className="shortlist-panel">
      <div className="section-heading">
        <h2>Your shortlist</h2>
        <p>
          {movies.length} {movies.length === 1 ? 'movie' : 'movies'} selected
        </p>
      </div>

      {movies.length === 0 ? (
        <EmptyState
          title="No movies saved yet"
          message="Use the Shortlist button to build your movie night plan."
        />
      ) : (
        <>
          <button type="button" onClick={onClearShortlist}>
              Clear Shortlist
          </button>

          <ul className="shortlist">
            {movies.map((movie) => (
              <li key={movie.id}>
                <div>
                  <strong>{movie.title}</strong>
                  <span>{movie.mood}</span>
                </div>
                <button type="button" onClick={() => onRemoveMovie(movie.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  )
}

export default Shortlist
