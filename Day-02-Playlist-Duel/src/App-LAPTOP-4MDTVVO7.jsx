import { useState } from 'react'
import './App.css'

const trailers = [
  {
    id: 'orbit',
    title: 'Orbit Break',
    genre: 'Sci-Fi',
    studio: 'Nova Frame',
    runtime: '2:14',
    tagline: 'A rescue pilot finds a city hiding above the clouds.',
    color: '#38bdf8',
    poster: 'linear-gradient(135deg, #0f172a, #38bdf8)',
  },
  {
    id: 'ember',
    title: 'Ember Street',
    genre: 'Action',
    studio: 'Rushlight Pictures',
    runtime: '2:03',
    tagline: 'One courier has one night to stop a city-wide blackout.',
    color: '#f97316',
    poster: 'linear-gradient(135deg, #431407, #f97316)',
  },
  {
    id: 'garden',
    title: 'The Last Garden',
    genre: 'Adventure',
    studio: 'Green Room Films',
    runtime: '1:58',
    tagline: 'Three friends follow a glowing map into a forbidden forest.',
    color: '#22c55e',
    poster: 'linear-gradient(135deg, #052e16, #22c55e)',
  },
  {
    id: 'signal',
    title: 'Signal 9',
    genre: 'Thriller',
    studio: 'Nightline Studios',
    runtime: '2:22',
    tagline: 'A radio host receives a warning from tomorrow.',
    color: '#a78bfa',
    poster: 'linear-gradient(135deg, #2e1065, #a78bfa)',
  },
]

function App() {
  const [selectedTrailerId, setSelectedTrailerId] = useState(null)
  const [votes, setVotes] = useState({})

  const totalVotes = trailers.reduce((sum, trailer) => {
    return sum + (votes[trailer.id] || 0)
  }, 0)

  const topVotes = Math.max(...trailers.map((trailer) => votes[trailer.id] || 0))
  const leaders = trailers.filter((trailer) => (votes[trailer.id] || 0) === topVotes)
  const winner = topVotes === 0 || leaders.length > 1 ? null : leaders[0]

  function handlePreview(trailerId) {
    setSelectedTrailerId((currentId) => {
      return currentId === trailerId ? null : trailerId
    })
  }

  function handleVote(trailerId) {
    setVotes((currentVotes) => ({
      ...currentVotes,
      [trailerId]: (currentVotes[trailerId] || 0) + 1,
    }))
  }

  return (
    <main className="app">
      <section className="hero">
        <p className="eyebrow">Trailer Showdown</p>
        <h1>Pick the trailer that deserves opening night.</h1>

        <div className="stats-bar">
          <StatPill label="Total votes" value={totalVotes} />
          <StatPill label="Now previewing" value={selectedTrailerId ? '1' : '0'} />
          <StatPill label="Current winner" value={winner ? winner.title : 'Waiting'} />
        </div>
      </section>

      {winner ? (
        <section className="winner-banner">
          <span style={{ background: winner.color }}></span>
          <p>{winner.title} is leading the showdown.</p>
        </section>
      ) : (
        <section className="winner-banner quiet">
          <span></span>
          <p>Vote for a trailer to create a clear leader.</p>
        </section>
      )}

      <section className="trailer-grid">
        {trailers.map((trailer) => {
          const voteCount = votes[trailer.id] || 0
          const isSelected = selectedTrailerId === trailer.id
          const isWinner = winner?.id === trailer.id

          return (
            <TrailerCard
              key={trailer.id}
              trailer={trailer}
              votes={voteCount}
              isSelected={isSelected}
              isWinner={isWinner}
              onPreview={handlePreview}
              onVote={handleVote}
            />
          )
        })}
      </section>
    </main>
  )
}

function TrailerCard({ trailer, votes, isSelected, isWinner, onPreview, onVote }) {
  return (
    <article className={`trailer-card ${isSelected ? 'selected' : ''} ${isWinner ? 'winner' : ''}`}>
      <div className="poster" style={{ background: trailer.poster }}>
        <span>{trailer.genre}</span>
      </div>

      <div className="card-content">
        <div className="title-row">
          <div>
            <p className="eyebrow">{trailer.studio}</p>
            <h2>{trailer.title}</h2>
          </div>
          <VoteBadge votes={votes} />
        </div>

        <p className="tagline">{trailer.tagline}</p>

        <div className="meta-row">
          <span>{trailer.runtime}</span>
          <span>{trailer.genre}</span>
          {isWinner && <span className="leader-label">Leading</span>}
        </div>

        {isSelected && (
          <div className="preview-box">
            <strong>Preview mode</strong>
            <p>Audience reaction is live. Click vote if this trailer wins your pick.</p>
          </div>
        )}

        <div className="actions">
          <button type="button" onClick={() => onPreview(trailer.id)}>
            {isSelected ? 'Close Preview' : 'Preview'}
          </button>
          <button type="button" className="vote-button" onClick={() => onVote(trailer.id)}>
            Vote
          </button>
        </div>
      </div>
    </article>
  )
}

function VoteBadge({ votes }) {
  return (
    <div className="vote-badge" aria-label={`${votes} votes`}>
      <strong>{votes}</strong>
      <span>votes</span>
    </div>
  )
}

function StatPill({ label, value }) {
  return (
    <div className="stat-pill">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  )
}

export default App
