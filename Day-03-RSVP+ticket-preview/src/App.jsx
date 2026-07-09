import { useState } from 'react'
import './App.css'

const emptyForm = {
  fullName: '',
  email: '',
  workshop: '',
  ticketType: 'Standard',
  notes: '',
}

function App() {
  const [formData, setFormData] = useState(emptyForm)
  const [errors, setErrors] = useState({})
  const [confirmation, setConfirmation] = useState('')
  const [theme, setTheme] = useState('light')

  function handleThemeChange() {
    if (theme === 'light') {
      setTheme('dark')
    } else {
      setTheme('light')
    }
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormData({
      ...formData,
      [name]: value,
    })
    setConfirmation('')
  }

  function validateForm() {
    const newErrors = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Name is required.'
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.'
    } else if (!formData.email.includes('@')) {
      newErrors.email = 'Enter a valid email address.'
    }

    if (!formData.workshop) {
      newErrors.workshop = 'Choose one workshop.'
    }

    return newErrors
  }

  function handleSubmit(event) {
    event.preventDefault()

    const validationErrors = validateForm()
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setConfirmation('')
      return
    }

    setConfirmation(`RSVP confirmed for ${formData.fullName}!`)
    setFormData(emptyForm)
  }

  return (
    <main className={`app ${theme}`}>
      <section className="intro">
        <div className="intro-top">
          <p className="eyebrow">React form practice</p>
          <button
            className="theme-button"
            type="button"
            onClick={handleThemeChange}
          >
            {theme === 'light' ? 'Dark background' : 'Light background'}
          </button>
        </div>
        <h1>Workshop RSVP + Ticket Preview</h1>
        <p>
          Type in the form and watch the attendee pass update instantly.
        </p>
      </section>

      <section className="workspace">
        <form className="rsvp-form" onSubmit={handleSubmit}>
          <h2>Signup Form</h2>

          {confirmation && <p className="success-message">{confirmation}</p>}

          <label>
            Full name
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              placeholder="Example: Anu Kumar"
            />
          </label>
          {errors.fullName && <p className="error-message">{errors.fullName}</p>}

          <label>
            Email
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="anu@example.com"
            />
          </label>
          {errors.email && <p className="error-message">{errors.email}</p>}

          <label>
            Workshop
            <select
              name="workshop"
              value={formData.workshop}
              onChange={handleChange}
            >
              <option value="">Select a workshop</option>
              <option value="React Basics">React Basics</option>
              <option value="UI Styling">UI Styling</option>
              <option value="JavaScript Logic">JavaScript Logic</option>
            </select>
          </label>
          {errors.workshop && <p className="error-message">{errors.workshop}</p>}

          <label>
            Ticket type
            <select
              name="ticketType"
              value={formData.ticketType}
              onChange={handleChange}
            >
              <option value="Standard">Standard</option>
              <option value="Student">Student</option>
              <option value="VIP">VIP</option>
            </select>
          </label>

          <label>
            Notes
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleChange}
              placeholder="Any food preference or access need?"
              rows="4"
            />
          </label>

          <button type="submit">Confirm RSVP</button>
        </form>

        <article className="ticket-card">
          <div className="ticket-top">
            <p className="ticket-label">Attendee Pass</p>
            <span>{formData.ticketType}</span>
          </div>

          <h2>{formData.fullName || 'Your name will appear here'}</h2>
          <p className="ticket-email">
            {formData.email || 'Add your email to complete the pass'}
          </p>

          <div className="ticket-detail">
            <span>Workshop</span>
            <strong>{formData.workshop || 'No workshop selected yet'}</strong>
          </div>

          <div className="ticket-detail">
            <span>Notes</span>
            <strong>{formData.notes || 'No notes added'}</strong>
          </div>

          {!formData.fullName && !formData.email && !formData.workshop && (
            <p className="empty-preview">
              Start typing in the form to create your live ticket preview.
            </p>
          )}
        </article>
      </section>
    </main>
  )
}

export default App
