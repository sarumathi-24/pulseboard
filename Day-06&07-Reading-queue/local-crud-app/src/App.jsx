import { useState } from 'react'
import './App.css'

const starterItems = [
  {
    id: 1,
    title: 'Read 10 pages',
    notes: 'Start with the React chapter.',
    category: 'Book',
    isDone: false,
  },
  {
    id: 2,
    title: 'Practice CRUD',
    notes: 'Use map for updates and filter for delete.',
    category: 'Article',
    isDone: true,
  },
]

const getVisibleItems = (items, filter) => {
  if (filter === 'completed' || filter === 'completedOnly') {
    return items.filter((item) => item.isDone)
  }

  if (filter === 'pending') {
    return items.filter((item) => !item.isDone)
  }

  return items
}

const getCounts = (items) => {
  const completed = items.filter((item) => item.isDone).length

  return {
    total: items.length,
    completed,
    pending: items.length - completed,
  }
}

function App() {
  const [items, setItems] = useState(starterItems)
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [category, setCategory] = useState('Book')
  const visibleItems = getVisibleItems(items, filter)
  const counts = getCounts(items)
  const isEditing = editingId !== null

  const resetForm = () => {
    setTitle('')
    setNotes('')
    setCategory('Book')
    setEditingId(null)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    const cleanTitle = title.trim()
    const cleanNotes = notes.trim()

    if (cleanTitle === '') {
      return
    }

    if (isEditing) {
      setItems((currentItems) =>
        currentItems.map((item) =>
          item.id === editingId
            ? { ...item, title: cleanTitle, notes: cleanNotes, category }
            : item,
        ),
      )
    } else {
      const newItem = {
        id: Date.now(),
        title: cleanTitle,
        notes: cleanNotes,
        category,
        isDone: false,
      }

      setItems((currentItems) => [newItem, ...currentItems])
    }

    resetForm()



  }

  const handleDelete = (id) => {
    setItems((currentItems) => currentItems.filter((item) => item.id !== id))

    if (editingId === id) {
      resetForm()
    }
  }

  const handleToggleStatus = (id) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id ? { ...item, isDone: !item.isDone } : item,
      ),
    )
  }

  const handleEdit = (item) => {
    setTitle(item.title)
    setNotes(item.notes)
    setCategory(item.category)
    setEditingId(item.id)
  }

  return (
    <main className="app">
      <header className="app-header">
        <div>
          <p className="eyebrow">Week 2 Days 6-7</p>
          <h1>File Reading</h1>
        </div>
      </header>

      <section className="stats" aria-label="Queue counts">
        <div>
          <span>{counts.total}</span>
          <p>Total</p>
        </div>
        <div>
          <span>{counts.completedonly}</span>
          <p>Completedonly</p>
        </div>
        <div>
          <span>{counts.pending}</span>
          <p>Pending</p>
        </div>
      </section>

      <section className="panel">
        <form className="item-form" onSubmit={handleSubmit}>
          <label>
            Item title
            <input
              type="text"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              placeholder="Example: Finish chapter 3"
            />
          </label>

          <label>
            Notes
            <textarea
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="Add a short note"
              rows="3"
            />
          </label>

          <label>
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              <option value="Book">Book</option>
              <option value="PDF">PDF</option>
              <option value="Article">Article</option>
              <option value="All categories">All categories</option>
            </select>
          </label>

          <div className="form-actions">
            <button type="submit">
              {isEditing ? 'Update item' : 'Add item'}
            </button>
            {isEditing && (
              <button type="button" className="secondary" onClick={resetForm}>
                Cancel
              </button>
            )}
          </div>
        </form>
      </section>

      <section className="toolbar" aria-label="Filter items">
        <button
          type="button"
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          All
        </button>
        <button
          type="button"
          className={filter === 'pending' ? 'active' : ''}
          onClick={() => setFilter('pending')}
        >
          Pending
        </button>
        <button
          type="button"
          className={filter === 'completedonly' ? 'active' : ''}
          onClick={() => setFilter('completedonly')}
        >
          Completed
        </button>
        <button
          type="button"
          className={filter === 'completedOnly' ? 'active' : ''}
          onClick={() => setFilter('completedOnly')}
        >
          Completedonly
        </button>
      </section>

      <section className="item-list" aria-label="Reading queue items">
        {visibleItems.length === 0 ? (
          <p className="empty">No items match this filter.</p>
        ) : (
          visibleItems.map((item) => (
            <article className="item-card" key={item.id}>
              <div className="item-content">
                <p className={item.isDone ? 'done item-title' : 'item-title'}>
                  {item.title}
                </p>
                <p className="item-category">{item.category}</p>
                <p className="item-notes">
                  {item.notes || 'No notes added yet.'}
                </p>
                <span className={item.isDone ? 'badge done-badge' : 'badge'}>
                  {item.isDone ? 'Completed' : 'Pending'}
                </span>
              </div>

              <div className="item-actions">
                <button type="button" onClick={() => handleToggleStatus(item.id)}>
                  {item.isDone ? 'Mark pending' : 'Mark complete'}
                </button>
                <button type="button" onClick={() => handleEdit(item)}>
                  Edit
                </button>
                <button
                  type="button"
                  className="danger"
                  onClick={() => handleDelete(item.id)}
                >
                  Delete
                </button>
              </div>
            </article>
          ))
        )}
      </section>
    </main>
  )
}

export default App







