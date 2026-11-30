import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import RecipeDetails from './pages/RecipeDetails'
import Favorites from './pages/Favorites'
import AddRecipe from './pages/AddRecipe'
import MyRecipeDetails from './pages/MyRecipeDetails'
import './App.css'

function App() {
  const [dark, setDark] = useState(() => {
    return localStorage.getItem('theme') === 'dark'
  })

  useEffect(() => {
    document.body.classList.toggle('dark', dark)
    localStorage.setItem('theme', dark ? 'dark' : 'light')
  }, [dark])

  // ❤️ Favorites - men localStorage
  const [favorites, setFavorites] = useState(() => {
    return JSON.parse(localStorage.getItem('favorites') || '[]')
  })

  // 📝 Custom Recipes - men localStorage
  const [customRecipes, setCustomRecipes] = useState(() => {
    return JSON.parse(localStorage.getItem('myRecipes') || '[]')
  })

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  useEffect(() => {
    localStorage.setItem('myRecipes', JSON.stringify(customRecipes))
  }, [customRecipes])

  const onToggleFav = (meal) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.idMeal === meal.idMeal)
      if (exists) return prev.filter(f => f.idMeal !== meal.idMeal)
      return [...prev, meal]
    })
  }

  return (
    <BrowserRouter>
      <Navbar dark={dark} setDark={setDark} favoritesCount={favorites.length} />
      <main>
        <Routes>
          <Route path="/" element={<Home favorites={favorites} onToggleFav={onToggleFav} customRecipes={customRecipes} />} />
          <Route path="/recipe/:id" element={<RecipeDetails favorites={favorites} onToggleFav={onToggleFav} />} />
          <Route path="/favorites" element={<Favorites favorites={favorites} onToggleFav={onToggleFav} />} />
          <Route path="/add" element={<AddRecipe customRecipes={customRecipes} setCustomRecipes={setCustomRecipes} />} />
          <Route path="/my-recipe/:id" element={<MyRecipeDetails customRecipes={customRecipes} />} />
        </Routes>
      </main>
      <footer>© 2026 TasteBuds</footer>
    </BrowserRouter>
  )
}

export default App