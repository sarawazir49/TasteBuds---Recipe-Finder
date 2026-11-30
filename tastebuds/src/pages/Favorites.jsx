import RecipeCard from '../components/RecipeCard'
import './Favorites.css'

export default function Favorites({ favorites = [], onToggleFav }) {
  return (
    <div>
      <h1 className="center">❤️ My Favorites</h1>
      <p className="center">You have {favorites.length} favorite recipes</p>

      {favorites.length === 0 ? (
        <p className="center">No favorites yet 😢<br />Go add some from Home!</p>
      ) : (
        <div className="grid">
          {favorites.map(meal => (
            <RecipeCard
              key={meal.idMeal}
              meal={meal}
              isFav={true}
              onToggleFav={onToggleFav}
            />
          ))}
        </div>
      )}
    </div>
  )
}