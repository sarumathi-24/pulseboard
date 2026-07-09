function UserDashboard({
  favorites,
  requests,
  loading,
  removingRequestId,
  onRefresh,
  onRemoveRequest,
}) {
  return (
    <div className="panel">
      <div className="section-title">
        <h2>User Dashboard</h2>
        <button onClick={() => onRefresh(true)} disabled={loading}>
          {loading ? 'Refreshing...' : 'Refresh'}
        </button>
      </div>

      <h3>Favorites</h3>
      {loading ? <p className="muted">Loading dashboard...</p> : null}
      {!loading && favorites.length === 0 ? <p>No favorites yet.</p> : null}
      {favorites.map((favorite) => (
        <p key={favorite.id}>{favorite.title}</p>
      ))}

      <h3>Requests</h3>
      {!loading && requests.length === 0 ? <p>No requests yet.</p> : null}
      {requests.map((request) => (
        <div className="dashboard-row" key={request.id}>
          <p>
            {request.title}: {request.status}
          </p>
          <button
            type="button"
            onClick={() => onRemoveRequest(request.id)}
            disabled={removingRequestId === request.id}
          >
            {removingRequestId === request.id ? 'Removing...' : 'Remove'}
          </button>
        </div>
      ))}
    </div>
  )
}

export default UserDashboard
