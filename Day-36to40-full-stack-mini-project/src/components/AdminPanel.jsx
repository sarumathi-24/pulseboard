function AdminPanel({
  rentals,
  rentalForm,
  editingRentalId,
  onRentalFormChange,
  onSaveRental,
  onStartEdit,
  onDeleteRental,
}) {
  return (
    <section className="panel admin-panel">
      <h2>Simple Admin CRUD</h2>
      <form className="admin-form" onSubmit={onSaveRental}>
        <input
          placeholder="Title"
          value={rentalForm.title}
          onChange={(event) => onRentalFormChange({ ...rentalForm, title: event.target.value })}
        />
        <input
          placeholder="City"
          value={rentalForm.city}
          onChange={(event) => onRentalFormChange({ ...rentalForm, city: event.target.value })}
        />
        <input
          placeholder="Rent"
          type="number"
          value={rentalForm.rent}
          onChange={(event) => onRentalFormChange({ ...rentalForm, rent: event.target.value })}
        />
        <input
          placeholder="Bedrooms"
          type="number"
          value={rentalForm.bedrooms}
          onChange={(event) => onRentalFormChange({ ...rentalForm, bedrooms: event.target.value })}
        />
        <input
          placeholder="Image URL"
          value={rentalForm.imageUrl}
          onChange={(event) => onRentalFormChange({ ...rentalForm, imageUrl: event.target.value })}
        />
        <textarea
          placeholder="Description"
          value={rentalForm.description}
          onChange={(event) =>
            onRentalFormChange({ ...rentalForm, description: event.target.value })
          }
        />
        <button>{editingRentalId ? 'Update Rental' : 'Create Rental'}</button>
      </form>

      <div className="admin-list">
        {rentals.map((rental) => (
          <div key={rental.id} className="admin-row">
            <span>{rental.title}</span>
            <div className="actions">
              <button onClick={() => onStartEdit(rental)}>Edit</button>
              <button onClick={() => onDeleteRental(rental.id)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default AdminPanel
