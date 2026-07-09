import { useEffect, useState } from 'react'
import AdminPanel from './components/AdminPanel.jsx'
import AppHeader from './components/AppHeader.jsx'
import AuthForm from './components/AuthForm.jsx'
import RentalDetail from './components/RentalDetail.jsx'
import RentalList from './components/RentalList.jsx'
import UserDashboard from './components/UserDashboard.jsx'
import './App.css'

const API_URL = 'http://localhost:4000/api'

function readSavedUser() {
  try {
    return JSON.parse(localStorage.getItem('rentalScoutUser'))
  } catch {
    return null
  }
}

function App() {
  const [rentals, setRentals] = useState([])
  const [selectedRental, setSelectedRental] = useState(null)
  const [user, setUser] = useState(readSavedUser)
  const [token, setToken] = useState(() => localStorage.getItem('rentalScoutToken') || '')
  const [message, setMessage] = useState('')
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [authLoading, setAuthLoading] = useState(false)
  const [requestMessage, setRequestMessage] = useState('')
  const [favorites, setFavorites] = useState([])
  const [requests, setRequests] = useState([])
  const [editingRentalId, setEditingRentalId] = useState(null)
  const [rentalForm, setRentalForm] = useState({
    title: '',
    city: '',
    rent: '',
    bedrooms: '',
    description: '',
    imageUrl: '',
  })

  useEffect(() => {
    loadRentals()
  }, [])

  useEffect(() => {
    if (token) {
      loadDashboard()
    }
  }, [token])

  async function api(path, options = {}) {
    const response = await fetch(`${API_URL}${path}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { Authorization: `Bearer ${token}` } : {}),
        ...options.headers,
      },
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.message || 'Something went wrong')
    }

    return data
  }

  async function loadRentals() {
    try {
      const data = await api('/rentals')
      setRentals(data)
      setSelectedRental(data[0] || null)
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function handleAuth(event) {
    event.preventDefault()

    if (authMode === 'signup' && !authForm.name.trim()) {
      setMessage('Name is required for signup')
      return
    }

    if (!authForm.email.trim() || !authForm.password.trim()) {
      setMessage('Email and password are required')
      return
    }

    try {
      setAuthLoading(true)
      setMessage(authMode === 'login' ? 'Logging in...' : 'Creating account...')

      const data = await api(`/auth/${authMode}`, {
        method: 'POST',
        body: JSON.stringify({
          name: authForm.name.trim(),
          email: authForm.email.trim(),
          password: authForm.password,
        }),
      })

      setUser(data.user)
      setToken(data.token)
      localStorage.setItem('rentalScoutUser', JSON.stringify(data.user))
      localStorage.setItem('rentalScoutToken', data.token)
      setMessage(
        authMode === 'login'
          ? `Logged in as ${data.user.name}`
          : `Account created. Logged in as ${data.user.name}`,
      )
      setAuthForm({ name: '', email: '', password: '' })
    } catch (error) {
      setMessage(error.message)
    } finally {
      setAuthLoading(false)
    }
  }

  function changeAuthMode(nextMode) {
    setAuthMode(nextMode)
    setAuthForm({ name: '', email: '', password: '' })
    setMessage(nextMode === 'login' ? 'Login with your account' : 'Create a new account')
  }

  async function saveFavorite() {
    if (!selectedRental) return

    try {
      const data = await api(`/favorites/${selectedRental.id}`, { method: 'POST' })
      setMessage(data.message)
      loadDashboard()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function submitRequest(event) {
    event.preventDefault()

    if (!selectedRental) return

    try {
      await api('/requests', {
        method: 'POST',
        body: JSON.stringify({
          rentalId: selectedRental.id,
          message: requestMessage,
        }),
      })

      setRequestMessage('')
      setMessage('Request submitted')
      loadDashboard()
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function loadDashboard() {
    if (!token) return

    try {
      const [favoriteData, requestData] = await Promise.all([
        api('/me/favorites'),
        api('/me/requests'),
      ])

      setFavorites(favoriteData)
      setRequests(requestData)
    } catch (error) {
      setMessage(error.message)
    }
  }

  async function saveRental(event) {
    event.preventDefault()

    try {
      const path = editingRentalId ? `/admin/rentals/${editingRentalId}` : '/admin/rentals'
      const method = editingRentalId ? 'PUT' : 'POST'

      await api(path, {
        method,
        body: JSON.stringify({
          ...rentalForm,
          rent: Number(rentalForm.rent),
          bedrooms: Number(rentalForm.bedrooms),
        }),
      })

      setRentalForm({
        title: '',
        city: '',
        rent: '',
        bedrooms: '',
        description: '',
        imageUrl: '',
      })
      setEditingRentalId(null)
      setMessage(editingRentalId ? 'Rental updated' : 'Rental created')
      loadRentals()
    } catch (error) {
      setMessage(error.message)
    }
  }

  function startEdit(rental) {
    setEditingRentalId(rental.id)
    setRentalForm({
      title: rental.title,
      city: rental.city,
      rent: String(rental.rent),
      bedrooms: String(rental.bedrooms),
      description: rental.description,
      imageUrl: rental.image_url || '',
    })
  }

  async function deleteRental(id) {
    try {
      await api(`/admin/rentals/${id}`, { method: 'DELETE' })
      setMessage('Rental deleted')
      loadRentals()
    } catch (error) {
      setMessage(error.message)
    }
  }

  function logout() {
    setUser(null)
    setToken('')
    localStorage.removeItem('rentalScoutUser')
    localStorage.removeItem('rentalScoutToken')
    setFavorites([])
    setRequests([])
    setMessage('Logged out')
  }

  return (
    <main>
      <AppHeader user={user} onLogout={logout} />

      {message && <p className="notice">{message}</p>}

      <section className="layout">
        <RentalList
          rentals={rentals}
          selectedRental={selectedRental}
          onSelectRental={setSelectedRental}
        />
        <RentalDetail
          selectedRental={selectedRental}
          requestMessage={requestMessage}
          onRequestMessageChange={setRequestMessage}
          onSaveFavorite={saveFavorite}
          onSubmitRequest={submitRequest}
        />
      </section>

      <section className="layout">
        <AuthForm
          authMode={authMode}
          authForm={authForm}
          authLoading={authLoading}
          user={user}
          onAuthModeChange={changeAuthMode}
          onAuthFormChange={setAuthForm}
          onSubmit={handleAuth}
        />
        <UserDashboard favorites={favorites} requests={requests} onRefresh={loadDashboard} />
      </section>

      {user?.is_admin && (
        <AdminPanel
          rentals={rentals}
          rentalForm={rentalForm}
          editingRentalId={editingRentalId}
          onRentalFormChange={setRentalForm}
          onSaveRental={saveRental}
          onStartEdit={startEdit}
          onDeleteRental={deleteRental}
        />
      )}
    </main>
  )
}

export default App
