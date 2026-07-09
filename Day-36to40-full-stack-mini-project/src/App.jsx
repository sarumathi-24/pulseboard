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
  const [messageType, setMessageType] = useState('info')
  const [authMode, setAuthMode] = useState('login')
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '' })
  const [authLoading, setAuthLoading] = useState(false)
  const [rentalsLoading, setRentalsLoading] = useState(false)
  const [detailLoading, setDetailLoading] = useState(false)
  const [dashboardLoading, setDashboardLoading] = useState(false)
  const [favoriteLoading, setFavoriteLoading] = useState(false)
  const [requestLoading, setRequestLoading] = useState(false)
  const [removingRequestId, setRemovingRequestId] = useState(null)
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

  function showMessage(text, type = 'info') {
    setMessage(text)
    setMessageType(type)
  }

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
      setRentalsLoading(true)
      const data = await api('/rentals')
      setRentals(data)
      if (data[0]) {
        loadRentalDetail(data[0].id)
      } else {
        setSelectedRental(null)
      }
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setRentalsLoading(false)
    }
  }

  async function loadRentalDetail(id) {
    try {
      setDetailLoading(true)
      const data = await api(`/rentals/${id}`)
      setSelectedRental(data)
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setDetailLoading(false)
    }
  }

  async function handleAuth(event) {
    event.preventDefault()

    if (authMode === 'signup' && !authForm.name.trim()) {
      showMessage('Name is required for signup', 'error')
      return
    }

    if (!authForm.email.trim() || !authForm.password.trim()) {
      showMessage('Email and password are required', 'error')
      return
    }

    try {
      setAuthLoading(true)
      showMessage(authMode === 'login' ? 'Logging in...' : 'Creating account...')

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
      showMessage(
        authMode === 'login'
          ? `Logged in as ${data.user.name}`
          : `Account created. Logged in as ${data.user.name}`,
        'success',
      )
      setAuthForm({ name: '', email: '', password: '' })
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setAuthLoading(false)
    }
  }

  function changeAuthMode(nextMode) {
    setAuthMode(nextMode)
    setAuthForm({ name: '', email: '', password: '' })
    showMessage(nextMode === 'login' ? 'Login with your account' : 'Create a new account')
  }

  async function saveFavorite() {
    if (!selectedRental) return

    try {
      setFavoriteLoading(true)
      const data = await api(`/favorites/${selectedRental.id}`, { method: 'POST' })
      showMessage(data.message, 'success')
      loadDashboard()
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setFavoriteLoading(false)
    }
  }

  async function submitRequest(event) {
    event.preventDefault()

    if (!selectedRental) return

    if (!requestMessage.trim()) {
      showMessage('Request message is required', 'error')
      return
    }

    try {
      setRequestLoading(true)
      await api('/requests', {
        method: 'POST',
        body: JSON.stringify({
          rentalId: selectedRental.id,
          message: requestMessage.trim(),
        }),
      })

      setRequestMessage('')
      showMessage('Request submitted', 'success')
      loadDashboard()
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setRequestLoading(false)
    }
  }

  async function removeRequest(requestId) {
    try {
      setRemovingRequestId(requestId)
      await api(`/requests/${requestId}`, { method: 'DELETE' })
      showMessage('Request removed', 'success')
      loadDashboard()
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setRemovingRequestId(null)
    }
  }

  async function loadDashboard(showSuccess = false) {
    if (!token) {
      showMessage('Login required to view dashboard', 'error')
      return
    }

    try {
      setDashboardLoading(true)
      const [favoriteData, requestData] = await Promise.all([
        api('/me/favorites'),
        api('/me/requests'),
      ])

      setFavorites(favoriteData)
      setRequests(requestData)
      if (showSuccess) {
        showMessage('Dashboard refreshed', 'success')
      }
    } catch (error) {
      showMessage(error.message, 'error')
    } finally {
      setDashboardLoading(false)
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
      showMessage(editingRentalId ? 'Rental updated' : 'Rental created', 'success')
      loadRentals()
    } catch (error) {
      showMessage(error.message, 'error')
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
      showMessage('Rental deleted', 'success')
      loadRentals()
    } catch (error) {
      showMessage(error.message, 'error')
    }
  }

  function logout() {
    setUser(null)
    setToken('')
    localStorage.removeItem('rentalScoutUser')
    localStorage.removeItem('rentalScoutToken')
    setFavorites([])
    setRequests([])
    showMessage('Logged out', 'success')
  }

  return (
    <main>
      <AppHeader user={user} onLogout={logout} />

      {message && <p className={`notice ${messageType}`}>{message}</p>}

      <section className="layout">
        <RentalList
          rentals={rentals}
          selectedRental={selectedRental}
          loading={rentalsLoading}
          onSelectRental={(rental) => loadRentalDetail(rental.id)}
        />
        <RentalDetail
          selectedRental={selectedRental}
          loading={detailLoading}
          favoriteLoading={favoriteLoading}
          requestLoading={requestLoading}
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
        <UserDashboard
          favorites={favorites}
          requests={requests}
          loading={dashboardLoading}
          removingRequestId={removingRequestId}
          onRefresh={loadDashboard}
          onRemoveRequest={removeRequest}
        />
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




