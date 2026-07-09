import { Link } from 'react-router-dom'

function HomePage() {
  return (
    <section className="hero-section">
      <div>
        <p className="eyebrow">Frontend routing practice</p>
        <h1>Rental Scout</h1>
        <p className="hero-copy">
          Browse local rental options, compare basic details, save favorites,
          and send a simple inquiry without using a real backend.
        </p>
        <div className="action-row">
          <Link className="button" to="/browse">
            Browse rentals
          </Link>
          <Link className="button secondary" to="/saved">
            View saved
          </Link>
        </div>
      </div>
    </section>
  )
}

export default HomePage
