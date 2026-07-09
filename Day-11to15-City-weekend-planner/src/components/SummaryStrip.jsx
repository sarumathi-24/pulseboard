export function SummaryStrip({ totalCount, visibleCount, savedCount }) {
  return (
    <section className="summary-strip" aria-label="Planner summary">
      <div>
        <strong>{totalCount}</strong>
        <span>Total ideas</span>
      </div>
      <div>
        <strong>{visibleCount}</strong>
        <span>Showing now</span>
      </div>
      <div>
        <strong>{savedCount}</strong>
        <span>Saved plan</span>
      </div>
    </section>
  )
}
