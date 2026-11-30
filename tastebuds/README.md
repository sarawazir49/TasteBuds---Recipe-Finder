# 🍔 TasteBuds - Recipe Finder

Hitta, spara och dela dina favoritrecept - på ett ställe!
Sök efter recept, lägg till dina egna, och spara favoriter.



---

## ✨ Vad kan man göra?

- **🔍 Sök Recept** - Sök efter recept på namn, ingrediens eller kategori
- **📄 Se Detaljer** - Ingredienser, steg-för-steg, tid & svårighetsgrad
- **❤️ Favoriter** - Spara dina favoritrecept - dom stannar kvar!
- **➕ Lägg Till Eget Recept** - Skapa ditt eget recept med bild & beskrivning
- **📱 Mina Recept** - Se alla recept DU har lagt till
- **🗑️ Ta Bort / Redigera** - Du bestämmer över dina egna recept

## 🛠️ Teknik

- React + Vite
- React Router
- CSS - egen design, ingen Tailwind
- LocalStorage - favoriter & egna recept sparas i webbläsaren

## 🚀 Så här startar du projektet

```bash
# 1. Gå in i mappen
cd tastebuds

# 2. Installera
npm install

# 3. Starta - lokalt
npm run dev

# 4. Öppna i webbläsaren
http://localhost:5173

📁 Mappstruktur

tastebuds/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── Navbar.jsx      - Meny + logo + sök
│   │   └── RecipeCard.jsx   - Kort för varje recept
│   ├── pages/
│   │   ├── Home.jsx         - Startsida + alla recept + sök
│   │   ├── RecipeDetails.jsx - Detaljer för ett recept
│   │   ├── Favorites.jsx    - Dina sparade favoriter
│   │   ├── AddRecipe.jsx    - Lägg till nytt recept
│   │   └── MyRecipeDetails.jsx - Detaljer för dina egna recept
│   ├── App.jsx              - Routing + layout
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md

💡 Hur funkar det?
Home - Visar alla recept. Du kan söka & filtrera.
Klicka på ett recept - Du kommer till RecipeDetails - där ser du allt.
Tryck ❤️ - Receptet sparas i Favorites (LocalStorage).
Add Recipe - Fyll i formulär - ditt recept hamnar i Mina Recept.
👩‍💻 Gjord av
Sara Al Wazir

🎯 TODO - Nästa steg
Lägga upp sidan online (Netlify / Vercel)
Hämta riktiga recept från API (t.ex. TheMealDB)
Lägga till kategorier: Veganskt, Desserter, Snabbt...
Sök med bild