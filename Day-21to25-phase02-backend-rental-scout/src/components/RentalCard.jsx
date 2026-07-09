import { Link } from 'react-router-dom'

function RentalCard({ rental, isSaved = false, onToggleSaved }) {
  return (
    <article className="rental-card">
      <img src={rental.image} alt={rental.title} />
      <div className="card-body">
        <div>
          <p className="eyebrow">
            {rental.city} - {rental.type}
          </p>
          <h2>{rental.title}</h2>
          <p className="price">Rs {rental.rent.toLocaleString()} / month</p>
          <p className={rental.isAvailable ? 'available' : 'not-available'}>
            {rental.isAvailable ? 'Available' : 'Not available'}
          </p>
        </div>

        <p>{rental.bedrooms} bedroom rental</p>

        <div className="tag-row">
          {rental.tags.slice(0, 2).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="card-actions">
          <Link className="button secondary" to={`/rentals/${rental.id}`}>
            View details
          </Link>
          <button
            className="button ghost"
            type="button"
            onClick={() => onToggleSaved(rental.id)}
          >
            {isSaved ? 'Remove' : 'Save'}
          </button>
        </div>
      </div>
    </article>
  )
}

export default RentalCard
