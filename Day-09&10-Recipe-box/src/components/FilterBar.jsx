function FilterBar({
  searchText,
  selectedCategory,
  showFavoritesOnly,
  categories,
  onSearchChange,
  onCategoryChange,
  onFavoriteFilterChange,
  onResetData,
}) {
  return (
    <section className="panel filter-bar" aria-label="Recipe filters">
      <label>
        Search
        <input
          type="search"
          value={searchText}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by title or ingredient"
        />
      </label>

      <label>
        Category
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="All">All categories</option>
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={showFavoritesOnly}
          onChange={(event) => onFavoriteFilterChange(event.target.checked)}
        />
        Favorites only
      </label>

      <button type="button" className="secondary-button" onClick={onResetData}>
        Reset data
      </button>
    </section>
  )
}

export default FilterBar
