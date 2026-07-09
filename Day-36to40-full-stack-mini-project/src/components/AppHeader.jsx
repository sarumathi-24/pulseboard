function AppHeader({ user, onLogout }) {
  return (
    <header className="topbar">
      <div>
        <p className="eyebrow">Full-stack mini capstone</p>
        <h1>Rental Scout</h1>
      </div>
      <div className="user-box">
        {user ? (
          <>
            <span>{user.name}</span>
            <button onClick={onLogout}>Logout</button>
          </>
        ) : (
          <span>Guest</span>
        )}
      </div>
    </header>
  )
}

export default AppHeader
