import { Link, useParams } from 'react-router-dom'
import StateMessage from '../components/StateMessage.jsx'
import { rentals } from '../data/rentals.js'

function DetailsPage({ savedIds, onToggleSaved }) {
  const { rentalId } = useParams()
  const rental = rentals.find((item) => item.id === rentalId)

  if (!rental) {
    return (
      <section className="page-section">
        <StateMessage
          title="Rental not found"
          message="This rental id does not match the local rental list."
          actionLabel="Back to browse"
          actionTo="/browse"
        />
      </section>
    )
  }

  return (
    <section className="detail-page">
      <img className="detail-image" src={rental.image} alt={rental.title} />

      <div className="detail-content">
        <p className="eyebrow">
          {rental.city} - {rental.type}
        </p>

        <h1>{rental.title}</h1>
        <p className="price">Rs {rental.rent.toLocaleString()} / month</p>

        <button
          className={
            rental.isAvailable
              ? 'status-button available'
              : 'status-button not-available'
          }
          type="button"
          disabled
          aria-label={
            rental.isAvailable
              ? 'This rental is available'
              : 'This rental is not available'
          }
        >
          {rental.isAvailable ? 'Available' : 'Not available'}
        </button>

        <p>{rental.description}</p>

        <div className="tag-row">
          {rental.tags.map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="action-row">
          {rental.isAvailable ? (
            <Link className="button" to={`/apply/${rental.id}`}>
              Inquiry / Apply
            </Link>
          ) : (
            <button className="button disabled" type="button" disabled>
              Not available
            </button>
          )}

          <button
            className="button ghost"
            type="button"
            onClick={() => onToggleSaved(rental.id)}
          >
            {savedIds.includes(rental.id) ? 'Remove saved' : 'Save rental'}
          </button>

          <Link className="button secondary" to="/browse">
            Back to browse
          </Link>
        </div>
      </div>
    </section>
  )
}

export default DetailsPage
