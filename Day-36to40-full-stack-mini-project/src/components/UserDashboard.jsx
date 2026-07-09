function UserDashboard({ favorites, requests, onRefresh }) {
  return (
    <div className="panel">
      <div className="section-title">
        <h2>User Dashboard</h2>
        <button onClick={onRefresh}>Refresh</button>
      </div>
      <h3>Favorites</h3>
      {favorites.length === 0 ? <p>No favorites yet.</p> : null}
      {favorites.map((favorite) => (
        <p key={favorite.id}>{favorite.title}</p>
      ))}
      <h3>Requests</h3>
      {requests.length === 0 ? <p>No requests yet.</p> : null}
      {requests.map((request) => (
        <p key={request.id}>
          {request.title}: {request.status}
        </p>
      ))}
    </div>
  )
}

export default UserDashboard
