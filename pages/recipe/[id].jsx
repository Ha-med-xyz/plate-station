import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import FavouriteButton from "@/components/FavouriteButton";
import StatusMessage from "@/components/StatusMessage";

export default function RecipePage( {favourites, toggleFavourite, plan, addToPlan } ) {
  const router = useRouter();
  const { id } = router.query;
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!router.isReady) return;
    setLoading(true);
  }, [router.isReady, id]);
  
  if (loading) 
    return <StatusMessage type="loading" title="Loading recipe…" />;

return (
    <article>
      <Link href="/search" className="text-[#1f3d2b] underline">Go back to search</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-[2fr_3fr]">
        {/* Image placeholder */}
        <div>
          <h1 className="font-display text-4xl font-extrabold">Meal name</h1>
          <p className="mt-2 text-[#1f3d2b]">Meal Category</p>
          <div className="mt-5 flex flex-col gap-4">
            <FavouriteButton saved={favourites.some((f) => f.idMeal === meal.idMeal)}
              onToggle={() => toggleFavourite()}
              className="self-start"/>
            {/* Add to planner placeholder */}
          </div>
          <h2 className="mt-8 font-display text-2xl font-bold">Ingredients</h2>
          {/* Ingredients list placeholder */}
        </div>
      </div>
      <h2 className="mt-10 font-display text-2xl font-bold">How to make</h2>
      <p className="mt-2 max-w-3xl whitespace-pre-line leading-relaxed">Instructions</p>
    </article>
  );
}
