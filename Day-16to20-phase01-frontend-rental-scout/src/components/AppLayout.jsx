import { NavLink, Outlet } from 'react-router-dom'

function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <NavLink to="/" className="brand">
          Rental Scout
        </NavLink>
        <nav className="nav-links" aria-label="Main navigation">
          <NavLink to="/browse">Browse</NavLink>
          <NavLink to="/saved">Saved</NavLink>
        </nav>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  )
}

export default AppLayout
