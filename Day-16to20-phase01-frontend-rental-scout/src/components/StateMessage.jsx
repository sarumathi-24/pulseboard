import { Link } from 'react-router-dom'

function StateMessage({ title, message, actionLabel, actionTo }) {
  return (
    <div className="state-message" role="status">
      <h2>{title}</h2>
      <p>{message}</p>
      {actionLabel && actionTo && (
        <Link className="button secondary" to={actionTo}>
          {actionLabel}
        </Link>
      )}
    </div>
  )
}

export default StateMessage
