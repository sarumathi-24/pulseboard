function RentalDetail({
  selectedRental,
  requestMessage,
  onRequestMessageChange,
  onSaveFavorite,
  onSubmitRequest,
}) {
  return (
    <div className="panel detail-panel">
      <h2>Rental Detail</h2>
      {selectedRental ? (
        <>
          {selectedRental.image_url && (
            <img src={selectedRental.image_url} alt={selectedRental.title} />
          )}
          <h3>{selectedRental.title}</h3>
          <p>{selectedRental.description}</p>
          <p>
            {selectedRental.city} | {selectedRental.bedrooms} bedroom | Rs.
            {selectedRental.rent}
          </p>
          <div className="actions">
            <button onClick={onSaveFavorite}>Save Favorite</button>
          </div>
          <form onSubmit={onSubmitRequest}>
            <textarea
              placeholder="Write a rental request message"
              value={requestMessage}
              onChange={(event) => onRequestMessageChange(event.target.value)}
            />
            <button>Submit Request</button>
          </form>
        </>
      ) : (
        <p>No rentals found.</p>
      )}
    </div>
  )
}

export default RentalDetail
