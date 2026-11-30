# 🍔 TasteBuds - Recipe Finder

Find, save and share your favorite recipes - all in one place!
Search for recipes, add your own, and save your favorites.

---

## ✨ What can you do?

- **🔍 Search Recipes** - Search by name, ingredient or category
- **📄 View Details** - Ingredients, step-by-step, time & difficulty
- **❤️ Favorites** - Save your favorite recipes - they stay saved!
- **➕ Add Your Own Recipe** - Create your own recipe with image & description
- **📱 My Recipes** - See all recipes YOU have added
- **🗑️ Delete / Edit** - You decide over your own recipes
- **🌙 Dark / Light Mode** - Switch theme with one click - it remembers your choice!
- **🥦 Smart Filters** - All, Chicken, Beef, Pasta, Dessert, Vegan - Vegan also shows Vegetarian recipes (so Falafel shows up!)

## 🛠️ Tech

- React + Vite
- React Router
- CSS - own design, no Tailwind
- TheMealDB API - 300+ real recipes from around the world
- LocalStorage - favorites, own recipes & theme are saved in the browser

## 🚀 How to start the project

```bash
# 1. Go into the folder
cd tastebuds

# 2. Install
npm install

# 3. Start - locally
npm run dev

# 4. Open in the browser
http://localhost:5173

📁 Folder Structure

tastebuds/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx      - Menu + logo + theme button
│   │   └── RecipeCard.jsx   - Card for each recipe
│   ├── pages/
│   │   ├── Home.jsx         - Start page + all recipes + search + filters
│   │   ├── RecipeDetails.jsx - Details for one recipe
│   │   ├── Favorites.jsx    - Your saved favorites
│   │   ├── AddRecipe.jsx    - Add a new recipe
│   │   └── MyRecipeDetails.jsx - Details for your own recipes
│   ├── App.jsx              - Routing + layout + Dark Mode + Favorites logic
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md

💡 How does it work?
Home - Shows all recipes. You can search & filter.
Click on a recipe - You go to RecipeDetails - there you see everything.
Press ❤️ - The recipe is saved in Favorites (LocalStorage).
Add Recipe - Fill in the form - your recipe ends up in My Recipes.
Dark Mode - Press 🌙 Dark in the Navbar - the whole site turns dark!

👩‍💻 Made by
Sara Al Wazir
Full-Stack Developer in Hässleholm, Sweden
🌐 Portfolio: https://sara-al-wazir-portfolio.netlify.app💻
 💼 LinkedIn: www.linkedin.com/in/sara-wazir-9351671b5
 📧 Email: sarawazir49@gmail.com
 📄 LicenseThis project is open source - feel free to use it and learn from it!Made with ❤️ by Sara in Sweden 🇸🇪

🎯 TODO - Next steps
Fetch real recipes from API (TheMealDB)
Add categories: Vegan, Desserts, Chicken, Beef, Pasta...
Dark / Light Mode
Put the site online (Netlify / Vercel)
Search with image
Edit own recipes