import { useEffect, useState } from 'react'
import RentalCard from '../components/RentalCard.jsx'
import StateMessage from '../components/StateMessage.jsx'

const API_URL = 'http://localhost:404/rentals'

function BrowsePage({ savedIds, onToggleSaved }) {
  const [rentals, setRentals] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchText, setSearchText] = useState('')
  const [city, setCity] = useState('All')
  const [type, setType] = useState('All')
  const [bedrooms, setBedrooms] = useState('All')
  const [availability, setAvailability] = useState('All')
  const [maxRent, setMaxRent] = useState('')
  const [sortBy, setSortBy] = useState('Default')

  useEffect(() => {
    async function loadRentals() {
      try {
        setIsLoading(true)
        setError('')

        const response = await fetch(API_URL)

        if (!response.ok) {
          throw new Error('Could not load rentals')
        }

        const result = await response.json()
        setRentals(result.data)
      } catch (err) {
        setError(err.message)
      } finally {
        setIsLoading(false)
      }
    }

    loadRentals()
  }, [])

  function resetFilters() {
    setSearchText('')
    setCity('All')
    setType('All')
    setBedrooms('All')
    setAvailability('All')
    setMaxRent('')
    setSortBy('Default')
  }

  const cities = ['All', ...new Set(rentals.map((rental) => rental.city))]
  const rentalTypes = ['All', ...new Set(rentals.map((rental) => rental.type))]

  const visibleRentals = rentals.filter((rental) => {
    const search = searchText.toLowerCase()
    const titleMatches = rental.title.toLowerCase().includes(search)
    const cityTextMatches = rental.city.toLowerCase().includes(search)
    const cityMatches = city === 'All' || rental.city === city
    const typeMatches = type === 'All' || rental.type === type
    const bedroomMatches =
      bedrooms === 'All' || rental.bedrooms === Number(bedrooms)
    const availabilityMatches =
      availability === 'All' ||
      (availability === 'Available' && rental.isAvailable) ||
      (availability === 'Not available' && !rental.isAvailable)
    const rentMatches = maxRent === '' || rental.rent <= Number(maxRent)

    return (
      (titleMatches || cityTextMatches) &&
      cityMatches &&
      typeMatches &&
      bedroomMatches &&
      availabilityMatches &&
      rentMatches
    )
  })

  const sortedRentals = [...visibleRentals].sort((a, b) => {
    if (sortBy === 'Rent low to high') {
      return a.rent - b.rent
    }

    if (sortBy === 'Rent high to low') {
      return b.rent - a.rent
    }

    return 0
  })

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Browse page</p>
        <h1>Find a rental</h1>
      </div>

      <div className="filter-bar">
        <label>
          Search
          <input
            aria-label="Search rentals by title or city"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
            placeholder="Search by title or city"
          />
        </label>

        <label>
          City
          <select value={city} onChange={(event) => setCity(event.target.value)}>
            {cities.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          Type
          <select value={type} onChange={(event) => setType(event.target.value)}>
            {rentalTypes.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>

        <label>
          Bedrooms
          <select
            value={bedrooms}
            onChange={(event) => setBedrooms(event.target.value)}
          >
            <option>All</option>
            <option value="1">1 bedroom</option>
            <option value="2">2 bedrooms</option>
            <option value="3">3 bedrooms</option>
          </select>
        </label>

        <label>
          Availability
          <select
            value={availability}
            onChange={(event) => setAvailability(event.target.value)}
          >
            <option>All</option>
            <option>Available</option>
            <option>Not available</option>
          </select>
        </label>

        <label>
          Max rent
          <input
            aria-label="Maximum monthly rent"
            type="number"
            value={maxRent}
            onChange={(event) => setMaxRent(event.target.value)}
            placeholder="Example: 30000"
          />
        </label>

        <label>
          Sort
          <select value={sortBy} onChange={(event) => setSortBy(event.target.value)}>
            <option>Default</option>
            <option>Rent low to high</option>
            <option>Rent high to low</option>
          </select>
        </label>

        <button
          className="button secondary filter-reset"
          type="button"
          onClick={resetFilters}
        >
          Reset filters
        </button>
      </div>

      {isLoading && (
        <StateMessage
          title="Loading rentals"
          message="Please wait while the app gets rentals from the backend."
        />
      )}

      {error && (
        <StateMessage
          title="Could not load rentals"
          message={error}
        />
      )}

      {!isLoading && !error && (
        <>
          <p className="results-count">
            Showing {sortedRentals.length} of {rentals.length} rentals
          </p>

          {sortedRentals.length > 0 ? (
            <div className="rental-grid">
              {sortedRentals.map((rental) => (
                <RentalCard
                  key={rental.id}
                  rental={rental}
                  isSaved={savedIds.includes(rental.id)}
                  onToggleSaved={onToggleSaved}
                />
              ))}
            </div>
          ) : (
            <StateMessage
              title="No rentals found"
              message="Try changing the search, rent, city, type, or availability filters."
            />
          )}
        </>
      )}
    </section>
  )
}

export default BrowsePage
