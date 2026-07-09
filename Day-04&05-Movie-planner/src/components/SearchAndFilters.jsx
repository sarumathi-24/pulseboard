function SearchAndFilters({
  searchText,
  onSearchChange,
  moods,
  selectedMood,
  onMoodChange,
  onClearFilters,
  hasActiveFilters,
}) {
  return (
    <section className="controls" aria-label="Movie filters">
      <label className="search-box">
        <span>Search movies</span>
        <input
          type="text"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Try popcorn, clue, rocket..."
        />
      </label>

      <div className="filter-group">
        <p>Filter by mood</p>
        <div className="filter-buttons">
          {moods.map((mood) => (
            <button
              key={mood}
              type="button"
              className={selectedMood === mood ? 'active' : ''}
              onClick={() => onMoodChange(mood)}
            >
              {mood}
            </button>
          ))}
          {hasActiveFilters && (
            <button type="button" onClick={onClearFilters}>
              Clear Filters
            </button>
          )}
        </div>
      </div>
    </section>
  )
}

export default SearchAndFilters
