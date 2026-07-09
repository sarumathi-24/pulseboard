function RecipeCard({ recipe, onToggleFavorite, onDeleteRecipe }) {
  return (
    <article className="recipe-card">
      <div>
        <p className="tag">{recipe.category}</p>
        <h3>{recipe.title}</h3>
      </div>

      <p className="ingredients">{recipe.ingredients}</p>

      <button
        type="button"
        className={recipe.isFavorite ? 'favorite-button active' : 'favorite-button'}
        onClick={() => onToggleFavorite(recipe.id)}
        aria-label={`Toggle favorite for ${recipe.title}`}
      >
        {recipe.isFavorite ? 'Favorite' : 'Mark favorite'}
      </button>
      <button
  type="button"
  className="delete-button"
  onClick={() => onDeleteRecipe(recipe.id)}
>
  Delete
</button>
    </article>
  )
}

export default RecipeCard
