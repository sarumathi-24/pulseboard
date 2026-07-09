import { useState } from 'react'
import './App.css'

const sunsetSongs = [
  {
    id: 1,
    title: 'Neon Coast',
    artist: 'Mira Vale',
    mood: 'Chill',
    duration: '3:42',
    cover: 'linear-gradient(135deg, #ff8a5b, #ffd166)',
  },
  {
    id: 2,
    title: 'Slow Signal',
    artist: 'Northroom',
    mood: 'Dreamy',
    duration: '4:08',
    cover: 'linear-gradient(135deg, #f15bb5, #fee440)',
  },
  {
    id: 3,
    title: 'City Glow',
    artist: 'Kai Monroe',
    mood: 'Groove',
    duration: '2:57',
    cover: 'linear-gradient(135deg, #00bbf9, #9b5de5)',
  },
]

const midnightSongs = [
  {
    id: 4,
    title: 'Blacklight Run',
    artist: 'Vanta Club',
    mood: 'Hype',
    duration: '3:18',
    cover: 'linear-gradient(135deg, #111827, #06d6a0)',
  },
  {
    id: 5,
    title: 'Pulse Drop',
    artist: 'Rhea Flux',
    mood: 'Dance',
    duration: '3:33',
    cover: 'linear-gradient(135deg, #ef476f, #118ab2)',
  },
  {
    id: 6,
    title: 'After Hours',
    artist: 'Echo Lane',
    mood: 'Moody',
    duration: '4:21',
    cover: 'linear-gradient(135deg, #3a0ca3, #4cc9f0)',
  },
]

const playlists = [
  {
    id: 'sunset',
    name: 'Sunset Drive',
    tagline: 'Warm tracks for the golden hour',
    songs: sunsetSongs,
  },
  {
    id: 'midnight',
    name: 'Midnight Bass',
    tagline: 'Late-night beats with extra punch',
    songs: midnightSongs,
  },
]

function App() {
  const [votes, setVotes] = useState({})
  const [playingId, setPlayingId] = useState(null)

  const playlistScores = playlists.map((playlist) => {
    const total = playlist.songs.reduce((sum, song) => {
      return sum + (votes[song.id] || 0)
    }, 0)

    return { id: playlist.id, total }
  })

  const totalVotes = playlistScores.reduce((sum, playlist) => {
    return sum + playlist.total
  }, 0)

  const highestScore = Math.max(...playlistScores.map((playlist) => playlist.total))
  const leaders = playlistScores.filter((playlist) => playlist.total === highestScore)
  const trendingPlaylist =
    highestScore === 0 || leaders.length > 1 ? 'Tie' : leaders[0].id

  const activeSongCount = playlists
    .flatMap((playlist) => playlist.songs)
    .filter((song) => votes[song.id] > 0 || song.id === playingId).length

  function handleVote(songId) {
    setVotes((currentVotes) => ({
      ...currentVotes,
      [songId]: (currentVotes[songId] || 0) + 1,
    }))
  }

  function handlePlay(songId) {
    setPlayingId((currentId) => (currentId === songId ? null : songId))
  }

  return (
    <main className="app">
      <header className="hero">
        <p className="eyebrow">Playlist Duel</p>
        <h1>Sunset vs Midnight</h1>
        <div className="stats-bar">
          <span>Total votes: {totalVotes}</span>
          <span>Trending: {trendingPlaylist}</span>
          <span>Active songs: {activeSongCount}</span>
        </div>
      </header>

      <section className="duel-grid">
        {playlists.map((playlist) => {
          const score = playlistScores.find((item) => item.id === playlist.id).total
          const isWinner = trendingPlaylist === playlist.id

          return (
            <PlaylistCard
              key={playlist.id}
              playlist={playlist}
              score={score}
              isWinner={isWinner}
              votes={votes}
              playingId={playingId}
              onVote={handleVote}
              onPlay={handlePlay}
            />
          )
        })}
      </section>
    </main>
  )
}

function PlaylistCard({
  playlist,
  score,
  isWinner,
  votes,
  playingId,
  onVote,
  onPlay,
}) {
  return (
    <article className={`playlist-card ${playlist.id} ${isWinner ? 'winner' : ''}`}>
      <div className="playlist-header">
        <div>
          <p className="eyebrow">{playlist.tagline}</p>
          <h2>{playlist.name}</h2>
        </div>
        <VoteBadge label={isWinner ? 'Winning' : 'Votes'} value={score} />
      </div>

      {playlist.songs.length === 0 ? (
        <p className="empty-message">No songs in this playlist yet.</p>
      ) : (
        <div className="song-list">
          {playlist.songs.map((song) => {
            const isPlaying = playingId === song.id
            const songVotes = votes[song.id] || 0

            return (
              <div
                className={`song-card ${isPlaying ? 'active' : ''}`}
                key={song.id}
              >
                <SongInfo song={song} isPlaying={isPlaying} votes={songVotes} />
                <SongActions
                  song={song}
                  isPlaying={isPlaying}
                  votes={songVotes}
                  onVote={onVote}
                  onPlay={onPlay}
                />
              </div>
            )
          })}
        </div>
      )}
    </article>
  )
}

function SongInfo({ song, isPlaying, votes }) {
  return (
    <div className="song-info">
      <div className="cover" style={{ background: song.cover }}>
        {song.title.charAt(0)}
      </div>
      <div>
        <div className="song-title-row">
          <h3>{song.title}</h3>
          <span className="mood-badge">{song.mood}</span>
        </div>
        <p>
          {song.artist} - {song.duration}
        </p>
        {isPlaying && <span className="playing-status">Now playing</span>}
        {votes >= 3 && <span className="favorite-status">Crowd Favorite</span>}
      </div>
    </div>
  )
}

function SongActions({ song, isPlaying, votes, onVote, onPlay }) {
  return (
    <div className="song-actions">
      <VoteBadge label="Song votes" value={votes} />
      <button type="button" onClick={() => onPlay(song.id)}>
        {isPlaying ? 'Pause' : 'Play'}
      </button>
      <button type="button" className="vote-button" onClick={() => onVote(song.id)}>
        Vote
      </button>
    </div>
  )
}

function VoteBadge({ label, value }) {
  return (
    <div className="vote-badge" aria-label={`${label}: ${value}`}>
      <strong>{value}</strong>
      <span>{label}</span>
    </div>
  )
}

export default App
