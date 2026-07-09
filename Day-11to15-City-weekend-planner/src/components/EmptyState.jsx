export function EmptyState({ onReset }) {
  return (
    <section className="empty-state" aria-live="polite">
      <h2>No matching weekend ideas</h2>
      <p>Try a different search word, change category, or reset filters.</p>
      <button type="button" onClick={onReset}>
        Reset filters
      </button>
    </section>
  )
}
