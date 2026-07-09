import { useEffect, useMemo, useState } from 'react'
import EmptyState from './components/EmptyState'
import FilterBar from './components/FilterBar'
import RecipeCard from './components/RecipeCard'
import RecipeForm from './components/RecipeForm'
import './App.css'

const STORAGE_KEY = 'recipe-box-recipes'

const starterRecipes = [
  {
    id: 1,
    title: 'Mango Overnight Oats',
    category: 'Breakfast',
    ingredients: 'Oats, milk, mango, honey, chia seeds',
    isFavorite: true,
  },
  {
    id: 2,
    title: 'Tomato Basil Pasta',
    category: 'Dinner',
    ingredients: 'Pasta, tomatoes, garlic, basil, olive oil',
    isFavorite: false,
  },
  {
    id: 3,
    title: 'Chickpea Salad Bowl',
    category: 'Lunch',
    ingredients: 'Chickpeas, cucumber, carrot, lemon, yogurt',
    isFavorite: false,
  }
  
]

function getStarterRecipes() {
  return starterRecipes.map((recipe) => ({ ...recipe }))
}

function App() {
  const [recipes, setRecipes] = useState([])
  const [searchText, setSearchText] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false)
  const [hasLoaded, setHasLoaded] = useState(false)

  useEffect(() => {
    const savedRecipes = localStorage.getItem(STORAGE_KEY)

    if (savedRecipes) {
      setRecipes(JSON.parse(savedRecipes))
    } else {
      setRecipes(getStarterRecipes())
    }

        setHasLoaded(true)
  }, [])

  useEffect(() => {
    if (hasLoaded) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes))
    }
  }, [recipes, hasLoaded])

  const categories = useMemo(() => {
    return [...new Set(recipes.map((recipe) => recipe.category))]
  }, [recipes])
  
  

  const filteredRecipes = recipes.filter((recipe) => {
    const searchValue = searchText.toLowerCase()
    const matchesSearch =
      recipe.title.toLowerCase().includes(searchValue) ||
      recipe.ingredients.toLowerCase().includes(searchValue)
    const matchesCategory =
      selectedCategory === 'All' || recipe.category === selectedCategory
    const matchesFavorite = !showFavoritesOnly || recipe.isFavorite

    return matchesSearch && matchesCategory && matchesFavorite
  })

  function handleAddRecipe(newRecipe) {
    const recipe = {
      id: Date.now(),
      ...newRecipe,
      isFavorite: false,
    }

    setRecipes((currentRecipes) => [recipe, ...currentRecipes])
  }

  function handleToggleFavorite(id) {
    setRecipes((currentRecipes) =>
      currentRecipes.map((recipe) =>
        recipe.id === id
          ? { ...recipe, isFavorite: !recipe.isFavorite }
          : recipe,
      ),
    )
  }
  function handleResetData() {
    const freshStarterRecipes = getStarterRecipes()

    setRecipes(freshStarterRecipes)
  localStorage.setItem(STORAGE_KEY, JSON.stringify(freshStarterRecipes))
    setSearchText('')
    setSelectedCategory('All')
    setShowFavoritesOnly(false)
  }
  function handleDeleteRecipe(id) {
  setRecipes((currentRecipes) =>
    currentRecipes.filter((recipe) => recipe.id !== id),
  )
}

  return (
    <main className="app-shell">
      <header className="hero-section">
        <div>
          <p className="eyebrow">Month 1 - Week 2 - Days 9-10</p>
          <h1>Colorful Recipe Box</h1>
          <p>
            Add recipes, save favorites, search ingredients, and keep your data
            in localStorage.
          </p>
        </div>
        <div className="stats-card">
          <span>{recipes.length}</span>
          <p>Total recipes</p>
        </div>
      </header>

      <section className="workspace">
        <RecipeForm onAddRecipe={handleAddRecipe} />

        <div className="recipe-area">
          <FilterBar
            searchText={searchText}
            selectedCategory={selectedCategory}
            showFavoritesOnly={showFavoritesOnly}
            categories={categories}
            onSearchChange={setSearchText}
            onCategoryChange={setSelectedCategory}
            onFavoriteFilterChange={setShowFavoritesOnly}
            onResetData={handleResetData}
          />

          <div className="list-heading">
            <h2>Recipes</h2>
            <p>{filteredRecipes.length} showing</p>
          </div>

          {filteredRecipes.length > 0 ? (
            <section className="recipe-grid">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onToggleFavorite={handleToggleFavorite}
                  onDeleteRecipe={handleDeleteRecipe}
                />
              ))}
            </section>
          ) : (
            <EmptyState />
          )}
        </div>
      </section>
    </main>
  )
}

export default App
