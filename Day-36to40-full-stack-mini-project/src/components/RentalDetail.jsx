function RentalDetail({
  selectedRental,
  loading,
  favoriteLoading,
  requestLoading,
  requestMessage,
  onRequestMessageChange,
  onSaveFavorite,
  onSubmitRequest,
}) {
  return (
    <div className="panel detail-panel">
      <h2>Rental Detail</h2>
      {loading ? <p className="muted">Loading rental detail...</p> : null}
      {!loading && selectedRental ? (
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
            <button onClick={onSaveFavorite} disabled={favoriteLoading}>
              {favoriteLoading ? 'Saving...' : 'Save Favorite'}
            </button>
          </div>
          <form onSubmit={onSubmitRequest}>
            <textarea
              placeholder="Write a rental request message"
              value={requestMessage}
              onChange={(event) => onRequestMessageChange(event.target.value)}
            />
            <button disabled={requestLoading}>
              {requestLoading ? 'Submitting...' : 'Submit Request'}
            </button>
          </form>
        </>
      ) : null}
      {!loading && !selectedRental ? <p>No rental selected.</p> : null}
    </div>
  )
}

export default RentalDetail
