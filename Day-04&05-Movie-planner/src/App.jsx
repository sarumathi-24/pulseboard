import { useState } from 'react'
import './App.css'
import { movies } from './data/movies'
import Header from './components/Header'
import SearchAndFilters from './components/SearchAndFilters'
import MovieList from './components/MovieList'
import Shortlist from './components/Shortlist'

function App() {
  const [searchText, setSearchText] = useState('')
  const [selectedMood, setSelectedMood] = useState('All')
  const [shortlist, setShortlist] = useState([])

  const moods = ['All', 'Funny', 'Action', 'Family', 'Mystery', 'Modern Love']

  const filteredMovies = movies.filter((movie) => {
    const matchesSearch = movie.title
      .toLowerCase()
      .includes(searchText.toLowerCase())
    const matchesMood = selectedMood === 'All' || movie.mood === selectedMood

    return matchesSearch && matchesMood
  })

  const hasActiveFilters = searchText !== '' || selectedMood !== 'All'

  function handleToggleShortlist(movieId) {
    if (shortlist.includes(movieId)) {
      setShortlist(shortlist.filter((id) => id !== movieId))
    } else {
      setShortlist([...shortlist, movieId])
    }
  }

  function handleClearShortlist() {
    setShortlist([])
  }

  const shortlistedMovies = movies.filter((movie) => shortlist.includes(movie.id))

  return (
    <main className="app">
      <Header shortlistCount={shortlist.length} />
      <p className="result-summary">
       Showing {filteredMovies.length} movies
       </p>


      <SearchAndFilters
        searchText={searchText}
        onSearchChange={setSearchText}
        moods={moods}
        selectedMood={selectedMood}
        onMoodChange={setSelectedMood}
        onClearFilters={() => {
          setSearchText('')
          setSelectedMood('All')
        }}
        hasActiveFilters={hasActiveFilters}
      />

      <section className="planner-grid">
        <MovieList
          movies={filteredMovies}
          shortlist={shortlist}
          onToggleShortlist={handleToggleShortlist}
        />
         
        <Shortlist
          movies={shortlistedMovies}
          onRemoveMovie={handleToggleShortlist}
          onClearShortlist={handleClearShortlist}
        />
      </section>
    </main>
  )
}

export default App
