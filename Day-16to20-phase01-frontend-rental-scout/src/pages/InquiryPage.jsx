import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StateMessage from '../components/StateMessage.jsx'
import { rentals } from '../data/rentals.js'

function InquiryPage() {
  const { rentalId } = useParams()
  const rental = rentals.find((item) => item.id === rentalId)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    moveInDate: '',
    message: '',
  })
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {
    const { name, value } = event.target
    setFormData({ ...formData, [name]: value })
    setError('')
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.phone.trim().length < 10) {
      setError('Please enter at least 10 digits.')
      return
    }

    setSent(true)
  }

  if (!rental) {
    return (
      <section className="page-section">
        <StateMessage
          title="Rental not found"
          message="This application link does not match the local rental list."
          actionLabel="Back to browse"
          actionTo="/browse"
        />
      </section>
    )
  }

  return (
    <section className="form-page">
      <div className="section-heading">
        <p className="eyebrow">Inquiry form</p>
        <h1>Apply for {rental.title}</h1>
      </div>

      {sent ? (
        <div className="confirmation">
          <h2>Inquiry saved locally</h2>
          <p>
            Thanks, {formData.name}. We will use {formData.phone} for this
            frontend practice confirmation.
          </p>
          <Link className="button" to="/browse">
            Browse more rentals
          </Link>
        </div>
      ) : (
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <label>
            Full name
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Phone number
            <input
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Move-in date
            <input
              name="moveInDate"
              type="date"
              value={formData.moveInDate}
              onChange={handleChange}
            />
          </label>

          <label>
            Message
            <textarea
              name="message"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="button" type="submit">
            Send inquiry
          </button>
        </form>
      )}
    </section>
  )
}

export default InquiryPage
