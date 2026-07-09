import { useEffect, useState } from 'react'
import { ActivityCard } from './components/ActivityCard.jsx'
import { EmptyState } from './components/EmptyState.jsx'
import { FilterBar } from './components/FilterBar.jsx'
import { SummaryStrip } from './components/SummaryStrip.jsx'
import { cityOptions } from './data/cityOptions.js'
import { getCategories, getFilteredOptions } from './helpers/plannerHelpers.js'
import './App.css'
import { PlanPanel } from './components/PlanPanel.jsx'

const categories = getCategories(cityOptions)
const PLAN_STORAGE_KEY = 'city-weekend-plan'

function App() {
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')
  const [plannedItems, setPlannedItems] = useState(() => {
    const savedPlan = localStorage.getItem(PLAN_STORAGE_KEY)

    return savedPlan ? JSON.parse(savedPlan) : []
  })

  const visibleOptions = getFilteredOptions(cityOptions, {
    searchText,
    selectedCategory,
    sortBy,
  })

  useEffect(() => {
    localStorage.setItem(PLAN_STORAGE_KEY, JSON.stringify(plannedItems))
  }, [plannedItems])

  function handleResetFilters() {
    setSearchText('')
    setSelectedCategory('All')
    setSortBy('default')
  }

  function handleAddToPlan(optionId) {
    setPlannedItems((currentItems) => {
      const alreadyPlanned = currentItems.some((item) => item.id === optionId)

      if (alreadyPlanned) {
        return currentItems
      }

      return [...currentItems, { id: optionId, note: '' }]
    })
  }

  function handleRemoveFromPlan(optionId) {
    setPlannedItems((currentItems) =>
      currentItems.filter((item) => item.id !== optionId),
    )
  }

  function handleUpdateNote(optionId, newNote) {
    setPlannedItems((currentItems) =>
      currentItems.map((item) =>
        item.id === optionId ? { ...item, note: newNote } : item,
      ),
    )
  }

  function handleClearPlan() {
    setPlannedItems([])
  }

  return (
    <main className="app-shell">
      <header className="app-header">
        <div>
          <p className="eyebrow">Week 3 project</p>
          <h1>City Weekend Planner</h1>
          <p className="intro">
            Explore local weekend ideas, filter them, and build a plan step by
            step.
          </p>
        </div>
      </header>

      <SummaryStrip
        totalCount={cityOptions.length}
        visibleCount={visibleOptions.length}
        savedCount={plannedItems.length}
      />

      <FilterBar
        searchText={searchText}
        selectedCategory={selectedCategory}
        sortBy={sortBy}
        categories={categories}
        onSearchChange={setSearchText}
        onCategoryChange={setSelectedCategory}
        onSortChange={setSortBy}
        onReset={handleResetFilters}
      />  
      <PlanPanel
        plannedItems={plannedItems}
        cityOptions={cityOptions}
        onRemoveFromPlan={handleRemoveFromPlan}
        onUpdateNote={handleUpdateNote}
        onClearPlan={handleClearPlan}
      />

      {visibleOptions.length > 0 ? (
        <section className="option-grid" aria-label="Weekend options">
          {visibleOptions.map((option) => {
            const isPlanned = plannedItems.some((item) => item.id === option.id)

            return (
              <ActivityCard
                key={option.id}
                option={option}
                isPlanned={isPlanned}
                onAddToPlan={handleAddToPlan}
              />
            )
          })}
         </section>
      ) : (
        <EmptyState onReset={handleResetFilters} />
      )}
    </main>
  )
}

export default App
