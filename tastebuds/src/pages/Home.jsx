import { useState, useEffect } from 'react'
import RecipeCard from '../components/RecipeCard'
import './Home.css'
const API = 'https://www.themealdb.com/api/json/v1/1'

export default function Home({ favorites = [], onToggleFav, customRecipes = [] }) {
  const [meals, setMeals] = useState([])
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('')
  const [loading, setLoading] = useState(true)

  const fetchMeals = async (query = '', cat = '') => {
    setLoading(true)
    try {
      let url = ''
      // Iza - Fi - Category - Rou7 - 3al filter.php - Hayda - Elly - Biyirja3 - Kil - El Pasta / Chicken...
      if (cat) {
        url = `${API}/filter.php?c=${cat}`
      } else if (query) {
        url = `${API}/search.php?s=${query}`
      } else {
        // Iza - Ma Fi - Chi - Jib - Kil - El Akel - Bi Tari2et - El 7rouf - La Ybayyin - Ktir!
        // Mnjib - a + b + c - La N3abbi - El Home
        const letters = ['a', 'b', 'c', 'd', 'e', 'p', 's', 'm']
        const all = []
        for (const l of letters) {
          const r = await fetch(`${API}/search.php?f=${l}`)
          const d = await r.json()
          if (d.meals) all.push(...d.meals)
        }
        // Im7i - El Mkarrar
        const unique = [...new Map(all.map(m => [m.idMeal, m])).values()]
        setMeals(unique)
        setLoading(false)
        return
      }
      const res = await fetch(url)
      const data = await res.json()
      setMeals(data.meals || [])
    } catch (e) {
      setMeals([])
    }
    setLoading(false)
  }

  // Lamma - Tifta7i - El Home - Jib - Kil - Chi
  useEffect(() => { fetchMeals('', '') }, [])

  // Lamma - Tkbsi - Category - Rou7 - 3al API - Jdid - Dighri!
  const handleCategory = (cat) => {
    setCategory(cat)
    setSearch('')
    fetchMeals('', cat)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    setCategory('')
    fetchMeals(search, '')
  }

  // El Custom - Bass - Elly - Binfalltir - 3andna - La2anno - Hiyye - 3andna - Kella
  const filteredCustom = customRecipes.filter(meal => {
    const matchesSearch = meal.strMeal.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category ? meal.strCategory === category : true
    return matchesSearch && matchesCategory
  })

  // Houn - Ma Ba2a - Nfalltir - El API - Marra - Tenye - La2anno - El API - Aslan - Jeb - El Category - El Sa7
  const allMeals = [...filteredCustom, ...meals]

  return (
    <div>
      <div className="hero">
        <h1>What Are You Craving Today? 😋</h1>
        <p>Discover over 300 recipes from all around the world!</p>
        <form onSubmit={handleSearch} className="search-box">
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search... Pasta, Chicken, Pizza..." />
          <button type="submit">🔍 Search</button>
        </form>
        <div className="filters">
          <button onClick={() => handleCategory('')} className={!category ? 'active' : ''}>All</button>
          <button onClick={() => handleCategory('Chicken')} className={category==='Chicken' ? 'active' : ''}>Chicken</button>
          <button onClick={() => handleCategory('Beef')} className={category==='Beef' ? 'active' : ''}>Beef</button>
          <button onClick={() => handleCategory('Pasta')} className={category==='Pasta' ? 'active' : ''}>Pasta</button>
          <button onClick={() => handleCategory('Dessert')} className={category==='Dessert' ? 'active' : ''}>Dessert</button>
          <button onClick={() => handleCategory('Vegetarian')} className={category==='Vegetarian' ? 'active' : ''}>Vegetarian</button>
        </div>
      </div>
      {loading ? <p className="center">⏳ Loading recipes...</p> : (
        allMeals.length === 0 ? <p className="center">No recipes found 😢</p> : (
          <div className="grid">
            {allMeals.map(meal => <RecipeCard key={meal.idMeal} meal={meal} isFav={favorites.some(f => f.idMeal === meal.idMeal)} onToggleFav={onToggleFav} />)}
          </div>
        )
      )}
    </div>
  )
}