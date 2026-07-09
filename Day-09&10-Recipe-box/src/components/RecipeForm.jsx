import { useState } from 'react'

function RecipeForm({ onAddRecipe }) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Breakfast')
  const [ingredients, setIngredients] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!title.trim() || !ingredients.trim()) {
      setError('Please add a title and ingredients.')
      return
    }

    onAddRecipe({
      title: title.trim(),
      category,
      ingredients: ingredients.trim(),
    })

    setTitle('')
    setCategory('Breakfast')
    setIngredients('')
    setError('')
  }

  return (
    <form className="panel recipe-form" onSubmit={handleSubmit}>
      <div>
        <p className="eyebrow">Add recipe</p>
        <h2>Build your recipe box</h2>
      </div>

      <label>
        Recipe title
        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Example: Lemon rice"
        />
      </label>

      <label>
        Category
        <select
          value={category}
          onChange={(event) => setCategory(event.target.value)}
        >
          <option>Breakfast</option>
          <option>Lunch</option>
          <option>Dinner</option>
          <option>Snack</option>
          <option>Dessert</option>
        </select>
      </label>

      <label>
        Ingredients
        <textarea
          value={ingredients}
          onChange={(event) => setIngredients(event.target.value)}
          placeholder="Write ingredients separated by commas"
          rows="4"
        />
      </label>

      {error && <p className="error">{error}</p>}

      <button type="submit" className="primary-button">
        Add recipe
      </button>
    </form>
  )
}

export default RecipeForm
