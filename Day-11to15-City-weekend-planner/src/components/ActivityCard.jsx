import { formatDuration, formatPrice } from '../helpers/plannerHelpers.js'

export function ActivityCard({ option, isPlanned, onAddToPlan }) {
  return (
    <article className="activity-card">
      <div className="card-topline">
        <span>{option.category}</span>
        <span>{option.mood}</span>
      </div>

      <h2>{option.title}</h2>
      <p>{option.description}</p>

      <dl className="detail-list">
        <div>
          <dt>Area</dt>
          <dd>{option.area}</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>{option.time}</dd>
        </div>
        <div>
          <dt>Cost</dt>
          <dd>{formatPrice(option.price)}</dd>
        </div>
        <div>
          <dt>Length</dt>
          <dd>{formatDuration(option.duration)}</dd>
        </div>
      </dl>

      <button
        type="button"
        className="save-button"
        disabled={isPlanned}
        onClick={() => onAddToPlan(option.id)}
      >
        {isPlanned ? 'Saved' : 'Save to plan'}
      </button>
    </article>
  )
}
