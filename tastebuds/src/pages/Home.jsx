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
      // If a category is selected, use filter.php to get all meals of that category
      if (cat) {
        url = `${API}/filter.php?c=${cat}`
      } else if (query) {
        // If user searched, use search.php to search by meal name
        url = `${API}/search.php?s=${query}`
      } else {
        // If no search and no category, load many meals using first letters
        // search.php?s= with empty string only returns a few meals, so we fetch by letters
        const letters = ['a', 'b', 'c', 'd', 'e', 'p', 's', 'm']
        const all = []
        for (const l of letters) {
          const r = await fetch(`${API}/search.php?f=${l}`)
          const d = await r.json()
          if (d.meals) all.push(...d.meals)
        }
        // Remove duplicate meals by idMeal
        const unique = [...new Map(all.map(m => [m.idMeal, m])).values()]
        setMeals(unique)
        setLoading(false)
        return
      }
      const res = await fetch(url)
      const data = await res.json()
      setMeals(data.meals || [])
    } catch (e) {
      // If API fails, show empty list
      setMeals([])
    }
    setLoading(false)
  }

  // Load all meals when Home first opens
  useEffect(() => { fetchMeals('', '') }, [])

  // When user clicks a category button, fetch that category from the API
  const handleCategory = (cat) => {
    setCategory(cat)
    setSearch('')
    fetchMeals('', cat)
  }

  // When user searches, clear category and fetch search results from API
  const handleSearch = (e) => {
    e.preventDefault()
    setCategory('')
    fetchMeals(search, '')
  }

  // Filter only custom recipes locally, because we already have all of them
  const filteredCustom = customRecipes.filter(meal => {
    const matchesSearch = meal.strMeal.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category ? meal.strCategory === category : true
    return matchesSearch && matchesCategory
  })

  // Combine custom recipes + API meals. No need to filter API meals again,
  // because the API already returned the correct category / search results.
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