export function getCategories(options) {
  const categoryNames = options.map((option) => option.category)
  return ['All', ...new Set(categoryNames)]
}

export function getFilteredOptions(
  options,
  { searchText, selectedCategory, sortBy },
) {
  const cleanSearch = searchText.trim().toLowerCase()

  const filteredOptions = options.filter((option) => {
    const matchesCategory =
      selectedCategory === 'All' || option.category === selectedCategory

    const searchableText = [
      option.title,
      option.category,
      option.area,
      option.mood,
      option.description,
    ]
      .join(' ')
      .toLowerCase()

    const matchesSearch =
      cleanSearch.length === 0 || searchableText.includes(cleanSearch)

    return matchesCategory && matchesSearch
  })

  return getSortedOptions(filteredOptions, sortBy)
}

export function getSortedOptions(options, sortBy) {
  return [...options].sort((firstOption, secondOption) => {
    if (sortBy === 'price-low') {
      return firstOption.price - secondOption.price
    }

    if (sortBy === 'duration-short') {
      return firstOption.duration - secondOption.duration
    }

    if (sortBy === 'title') {
      return firstOption.title.localeCompare(secondOption.title)
    }

    return firstOption.id - secondOption.id
  })
}

export function formatPrice(price) {
  return price === 0 ? 'Free' : `Rs. ${price}`
}

export function formatDuration(minutes) {
  if (minutes < 60) {
    return `${minutes} min`
  }

  const hours = Math.floor(minutes / 60)
  const remainingMinutes = minutes % 60

  return remainingMinutes === 0
    ? `${hours} hr`
    : `${hours} hr ${remainingMinutes} min`
}
