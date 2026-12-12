import Link from "next/link";
import StatusMessage from "@/components/StatusMessage";

export default function FavouritesPage({ favourites, toggleFavourite, clearFavourites }) {
  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-extrabold">Favourites</h1>
        {favourites.length > 0 && (
          <button onClick={clearFavourites} className="rounded-full px-4 py-2 font-semibold ring-2 text-red-500 hover:bg-red-500">
            Clear all
          </button>
        )}
      </div>
      {favourites.length === 0 ? (
        <StatusMessage title="No favourites yet">
          Press Save on any recipe and it will appear here. <Link href="/search" className="underline">Find a recipe</Link>
        </StatusMessage>
      ) : (
        <RecipeGrid meals={favourites} favourites={favourites} onToggleFavourite={toggleFavourite} />
      )}
    </>
  );
}