import { useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import AppLayout from './components/AppLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import BrowsePage from './pages/BrowsePage.jsx'
import SavedPage from './pages/SavedPage.jsx'
import DetailsPage from './pages/DetailsPage.jsx'
import InquiryPage from './pages/InquiryPage.jsx'
import './App.css'

function App() {
  const [savedIds, setSavedIds] = useState([])

  function toggleSaved(rentalId) {
    const isAlreadySaved = savedIds.includes(rentalId)

    if (isAlreadySaved) {
      setSavedIds(savedIds.filter((id) => id !== rentalId))
    } else {
      setSavedIds([...savedIds, rentalId])
    }
  }

  return (
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="browse"
          element={<BrowsePage savedIds={savedIds} onToggleSaved={toggleSaved} />}
        />
        <Route
          path="saved"
          element={<SavedPage savedIds={savedIds} onToggleSaved={toggleSaved} />}
        />
        <Route
          path="rentals/:rentalId"
          element={<DetailsPage savedIds={savedIds} onToggleSaved={toggleSaved} />}
        />
        <Route path="apply/:rentalId" element={<InquiryPage />} />
      </Route>
    </Routes>
  )
}

export default App
