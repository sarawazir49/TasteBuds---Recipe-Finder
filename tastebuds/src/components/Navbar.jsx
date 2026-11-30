import { Link } from 'react-router-dom'
import './Navbar.css'
export default function Navbar({ favoritesCount, dark, setDark }) {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">🍔 TasteBuds</Link>
      <div className="nav-links">
        <Link to="/">🏠 Home</Link>
        <Link to="/add" className="add-btn">➕ Add Recipe</Link>
        <Link to="/favorites">❤️ Favorites ({favoritesCount})</Link>
        {/* 👈 HAYDA EL KABSE EL JDIDE */}
        <button onClick={() => setDark(!dark)} className="theme-btn">
          {dark ? '☀️ Light' : '🌙 Dark'}
        </button>
      </div>
    </nav>
  )
}