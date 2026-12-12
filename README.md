# PlateStation

PlateStation helps you find recipes and keep the ones you like. Search by name, browse by category, open a full recipe, and save favourites.

- Author: Hassan Ahmed
- Recipe data: [TheMealDB](https://www.themealdb.com/api.php)

## Tech stack

Framework -> Next.js (Pages Router) with React 
Styling -> Tailwind CSS, written inline as utility classes
Data -> TheMealDB REST API, fetched in `useEffect`
State -> React `useState`, lifted to `_app.js` and passed down as props

## How to use

```bash
npm install
npm run dev      # http://localhost:3000
```

Other scripts: `npm run build` (production build) and `npm start` (serve the build).

## Pages (implemented)

| Route | File | Function |
| --- | --- | --- |
| `/search` | `src/pages/search.js` | Search box with validation, category chips, results grid |
| `/recipe/[id]` | `src/pages/recipe/[id].js` | Dynamic route: photo, ingredients, method, favourite button |
| `/favourites` | `src/pages/favourites.js` | Saved recipes, with "Remove all" |

## Project structure

```
src/
  components/
    Layout.js          Page shell: Navbar, main, Footer
    Navbar.js          Links, active page highlight, favourites count symbol
    Footer.js          Author name and TheMealDB attribution
    SearchBar.js       Search form with error message
    CategoryFilter.js  Category chips (toggle buttons)
    RecipeGrid.js      Responsive grid of cards
    RecipeCard.js      One recipe with a heart button
    FavouriteButton.js Heart toggle
    StatusMessage.js   Shared loading, error and empty states
  lib/
    mealdb.js          Turns raw API fields into objects
  pages/
    _app.js            Holds the favourites state
    _document.js       Sets lang and the favicon
    search.js  
    favourites.js
    recipe/[id].js
  styles/globals.css   
public/images/         Static assets
```