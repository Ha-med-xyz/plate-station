import "@/styles/globals.css";
import { useState } from "react";
import Layout from "@/components/Layout"

export default function App({ Component, pageProps }) {

const [favourites, setFavourites] = useState([]);

const isFavourite = (id) => favourites.some((recipe) => recipe.id === id);

const toggleFavourite = (recipe) => {
    setFavourites((current) =>
      current.some((saved) => saved.id === recipe.id)
        ? current.filter((saved) => saved.id !== recipe.id)
        : [...current, recipe]
    );
  };

const clearFavourites = () => setFavourites([]);

  return (
    <Layout favouritesCount={favourites.length}>
      <Component
        {...pageProps}
        favourites={favourites}
        isFavourite={isFavourite}
        onToggleFavourite={toggleFavourite}
        onClearFavourites={clearFavourites}
      />
    </Layout>
  );

}
