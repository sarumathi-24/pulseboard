export function PlanPanel({
  plannedItems,
  cityOptions,
  onRemoveFromPlan,
  onUpdateNote,
  onClearPlan,
}) {
  const plannedDetails = plannedItems.map((plannedItem) => {
    const option = cityOptions.find((item) => item.id === plannedItem.id)

    return {
      ...option,
      note: plannedItem.note,
    }
  })

  return (
    <aside className="plan-panel">
      <h2>Your plan</h2>

      {plannedItems.length === 0 ? (
        <p>No saved items yet. Add one activity to start your weekend plan.</p>
      ) : (
        <>
          <button type="button" className="clear-plan-button" onClick={onClearPlan}>
            Clear plan
          </button>

          <ul className="plan-list">
            {plannedDetails.map((item) => (
              <li key={item.id}>
                <strong>{item.title}</strong>
                <span>{item.time} - {item.area}</span>

                <label className="note-field">
                  <span>Note</span>
                  <textarea
                    value={item.note}
                    placeholder="Add a reminder..."
                    onChange={(event) =>
                      onUpdateNote(item.id, event.target.value)
                    }
                  />
                </label>

                <button type="button" onClick={() => onRemoveFromPlan(item.id)}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        </>
      )}
    </aside>
  )
}
