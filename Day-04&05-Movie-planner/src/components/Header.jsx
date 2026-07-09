function Header({ shortlistCount }) {
  return (
    <header className="header">
      <div>
        <p className="eyebrow">Weekend picker</p>
        <h1>Movie Night Planner</h1>
        <p className="intro">
          Search the mock movie list, filter by mood, and save your shortlist.
        </p>
      </div>

      <div className="shortlist-count">
        <span>{shortlistCount}</span>
        <p>saved</p>
      </div>
    </header>
  )
}

export default Header
