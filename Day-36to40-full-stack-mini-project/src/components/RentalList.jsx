function RentalList({ rentals, selectedRental, loading, onSelectRental }) {
  return (
    <div className="panel">
      <h2>Browse Rentals</h2>
      {loading ? <p className="muted">Loading rentals...</p> : null}
      {!loading && rentals.length === 0 ? <p>No rentals found.</p> : null}
      <div className="rental-list">
        {rentals.map((rental) => (
          <button
            className={selectedRental?.id === rental.id ? 'rental active' : 'rental'}
            key={rental.id}
            onClick={() => onSelectRental(rental)}
            disabled={loading}
          >
            <strong>{rental.title}</strong>
            <span>
              {rental.city} | Rs.{rental.rent}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}

export default RentalList
