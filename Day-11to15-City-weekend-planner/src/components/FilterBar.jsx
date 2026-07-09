export function FilterBar({
  searchText,
  selectedCategory,
  sortBy,
  categories,
  onSearchChange,
  onCategoryChange,
  onSortChange,
  onReset,
}) {
  return (
    <section className="filter-bar" aria-label="Filters">
      <label className="search-field">
        <span>Search</span>
        <input
          type="search"
          value={searchText}
          placeholder="Try food, lake, music..."
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </label>

      <label className="category-field">
        <span>Category</span>
        <select
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>
      </label>

      <label className="sort-field">
        <span>Sort</span>
        <select
          value={sortBy}
          onChange={(event) => onSortChange(event.target.value)}
        >
          <option value="default">Recommended</option>
          <option value="price-low">Lowest cost</option>
          <option value="duration-short">Shortest time</option>
          <option value="title">A to Z</option>
        </select>
      </label>

      <button type="button" onClick={onReset}>
        Reset
      </button>
    </section>
  )
}
