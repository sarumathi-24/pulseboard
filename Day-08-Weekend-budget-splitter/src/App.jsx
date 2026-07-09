import { useState } from 'react'
import './App.css'

const initialExpenses = [
  { id: 1, title: 'Cab to beach', category: 'Travel', amount: 1200 },
  { id: 2, title: 'Snacks', category: 'Food', amount: 850 },
]

function parseMoney(value) {
  const number = Number(value)

  if (value.trim() === '') {
    return { value: 0, error: 'Enter an amount.' }
  }

  if (Number.isNaN(number)) {
    return { value: 0, error: 'Amount must be a number.' }
  }

  if (number <= 0) {
    return { value: 0, error: 'Amount must be greater than 0.' }
  }

  return { value: number, error: '' }
}
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount)
}

function getTotal(expenses) {
  return expenses.reduce((total, expense) => total + expense.amount, 0)
}

function getCategoryTotals(expenses) {
  return expenses.reduce((totals, expense) => {
    totals[expense.category] = (totals[expense.category] || 0) + expense.amount
    return totals
  }, {})
}

function SummaryCard({ label, value, note }) {
  return (
    <article className="summary-card">
      <p>{label}</p>
      <strong>{value}</strong>
      <span>{note}</span>
    </article>
  )
}

function ExpenseForm({ onAddExpense }) {
  const [formData, setFormData] = useState({
    title: '',
    category: 'Food',
    amount: '',
  })
  const [error, setError] = useState('')

  function handleInputChange(event) {
    const { name, value } = event.target

    setFormData((currentData) => ({
      ...currentData,
      [name]: value,
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (formData.title.trim() === '') {
      setError('Expense name is required.')
      return
    }

    const parsedAmount = parseMoney(formData.amount)

    if (parsedAmount.error) {
      setError(parsedAmount.error)
      return
    }

    onAddExpense({
      id: Date.now(),
      title: formData.title.trim(),
      category: formData.category,
      amount: parsedAmount.value,
    })

    setFormData({
      title: '',
      category: 'Food',
      amount: '',
    })
    setError('')
  }

  return (
    <form className="panel expense-form" onSubmit={handleSubmit}>
      <div>
        <h2>Add expense</h2>
        <p>Save each trip cost as one item.</p>
      </div>

      <label>
        Expense name
        <input
          name="title"
          type="text"
          value={formData.title}
          onChange={handleInputChange}
          placeholder="Example: Dinner"
        />
      </label>

      <label>
        Category
        <select
          name="category"
          value={formData.category}
          onChange={handleInputChange}
        >
          <option>Food</option>
          <option>Travel</option>
          <option>Stay</option>
          <option>Tickets</option>
          <option>Other</option>
        </select>
      </label>

      <label>
        Amount
        <input
          name="amount"
          type="number"
          min="0"
          step="1"
          value={formData.amount}
          onChange={handleInputChange}
          placeholder="Example: 1500"
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit">Add expense</button>
    </form>
  )
}

function ExpenseList({
  expenses,
  onDeleteExpense,
  editingId,
  onStartEdit,
  onUpdateAmount,
}) {
  const [editAmount, setEditAmount] = useState('')
  const [editError, setEditError] = useState('')

  function handleSave(id) {
    const error = onUpdateAmount(id, editAmount)
    setEditError(error)
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <h2>Trip expenses</h2>
          <p>{expenses.length} saved items</p>
        </div>
      </div>

      <div className="expense-list">
        {expenses.map((expense) => (
          <article className="expense-item" key={expense.id}>
            <div>
              <strong>{expense.title}</strong>
              <span>{expense.category}</span>
              {editingId === expense.id && <span>Ready to edit amount</span>}
            </div>
            <div className="expense-actions">
              {editingId === expense.id ? (
                <input
                  type="number"
                  value={editAmount}
                  onChange={(event) => setEditAmount(event.target.value)}
                />
              ) : (
                <p>{formatCurrency(expense.amount)}</p>
              )}

              {editingId === expense.id && (
                <button type="button" onClick={() => handleSave(expense.id)}>
                  Save
                </button>
              )}
              {editingId !== expense.id && (
               <button
              type="button"
             onClick={() => {
            onStartEdit(expense.id)
           setEditAmount(String(expense.amount))
           setEditError('')
           }}
          >
         Edit
         </button>
        )} 
              <button
                type="button"
                onClick={() => onDeleteExpense(expense.id)}
                aria-label={`Delete ${expense.title}`}
              >
                Delete
              </button>
            </div>
            {editingId === expense.id && editError && (
              <p className="error">{editError}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}

function SubtotalList({ categoryTotals }) {
  const entries = Object.entries(categoryTotals)

  return (
    <section className="panel">
      <h2>Subtotals</h2>
      <div className="subtotal-list">
        {entries.map(([category, total]) => (
          <div className="subtotal-row" key={category}>
            <span>{category}</span>
            <strong>{formatCurrency(total)}</strong>
          </div>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [peopleCount, setPeopleCount] = useState('4')
  const [expenses, setExpenses] = useState(initialExpenses)
  const [editingId, setEditingId] = useState(null)

  const totalBudget = getTotal(expenses)
  const parsedPeople = Number(peopleCount)
  const peopleError =
    peopleCount.trim() === '' || Number.isNaN(parsedPeople) || parsedPeople <= 0
      ? 'Enter at least 1 person.'
      : ''
  const perPerson = peopleError ? 0 : totalBudget / parsedPeople
  const categoryTotals = getCategoryTotals(expenses)

  function addExpense(expense) {
    setExpenses((currentExpenses) => [expense, ...currentExpenses])
  }

  function deleteExpense(id) {
    setExpenses((currentExpenses) =>
      currentExpenses.filter((expense) => expense.id !== id),
    )
  }

  function updateExpenseAmount(id, newAmount) {
    const parsedAmount = parseMoney(newAmount)

    if (parsedAmount.error) {
      return parsedAmount.error
    }

    setExpenses((currentExpenses) =>
      currentExpenses.map((expense) =>
        expense.id === id
          ? { ...expense, amount: parsedAmount.value }
          : expense,
      ),
    )

    setEditingId(null)
    return ''
  }

  return (
    <main className="app">
      <section className="hero">
        <div>
          <p className="eyebrow">Weekend trip planner</p>
          <h1>Budget Splitter</h1>
          
          
          
        </div>
      </section>

      <section className="summary-grid">
        <SummaryCard
          label="Total budget"
          value={formatCurrency(totalBudget)}
          note="Derived from all expenses"
        />
        <SummaryCard
          label="Per person"
          value={formatCurrency(perPerson)}
          note={peopleError || `Split between ${parsedPeople} people`}
        />
        <div className="summary-card people-card">
          <label>
            People
            <input
              type="number"
              min="1"
              value={peopleCount}
              onChange={(event) => setPeopleCount(event.target.value)}
            />
          </label>
          {peopleError && <span className="error">{peopleError}</span>}
        </div>
      </section>

      <section className="layout">
        <ExpenseForm onAddExpense={addExpense} />
        <div className="stack">
          <ExpenseList
            expenses={expenses}
            onDeleteExpense={deleteExpense}
            editingId={editingId}
            onStartEdit={setEditingId}
            onUpdateAmount={updateExpenseAmount}
          />
          <SubtotalList categoryTotals={categoryTotals} />
        </div>
      </section>
    </main>
  )
}
export default App
