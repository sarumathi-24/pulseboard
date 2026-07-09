import RentalCard from '../components/RentalCard.jsx'
import StateMessage from '../components/StateMessage.jsx'
import { rentals } from '../data/rentals.js'

function SavedPage({ savedIds, onToggleSaved }) {
  const savedRentals = rentals.filter((rental) => savedIds.includes(rental.id))

  return (
    <section className="page-section">
      <div className="section-heading">
        <p className="eyebrow">Saved page</p>
        <h1>Favorite rentals</h1>
        <p>
          These rentals are selected from the same local list using saved ids.
        </p>
      </div>

      {savedRentals.length > 0 ? (
        <div className="rental-grid">
          {savedRentals.map((rental) => (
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
          title="No saved rentals yet"
          message="Go to Browse and save a rental you like."
          actionLabel="Browse rentals"
          actionTo="/browse"
        />
      )}
    </section>
  )
}

export default SavedPage
