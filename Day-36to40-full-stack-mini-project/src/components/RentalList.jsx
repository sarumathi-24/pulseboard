function RentalList({ rentals, selectedRental, onSelectRental }) {
  return (
    <div className="panel">
      <h2>Browse Rentals</h2>
      <div className="rental-list">
        {rentals.map((rental) => (
          <button
            className={selectedRental?.id === rental.id ? 'rental active' : 'rental'}
            key={rental.id}
            onClick={() => onSelectRental(rental)}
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
