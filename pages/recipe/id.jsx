import Link from "next/link";
export default function RecipePage() {
return (
    <article>
      <Link href="/search" className="text-[#1f3d2b] underline">Go back to search</Link>
      <div className="mt-4 grid gap-8 md:grid-cols-[2fr_3fr]">
        {/* Image placeholder */}
        <div>
          <h1 className="font-display text-4xl font-extrabold">Meal Name</h1>
          <p className="mt-2 text-[#1f3d2b]">Meal Category</p>
          <div className="mt-5 flex flex-col gap-4">
            <button>Add to favourites</button>
            <button>Add to planner</button>
          </div>
          <h2 className="mt-8 font-display text-2xl font-bold">Ingredients</h2>
          {/* Ingredients list placeholder */}
        </div>
      </div>
      <h2 className="mt-10 font-display text-2xl font-bold">How to make</h2>
      <p className="mt-2 max-w-3xl whitespace-pre-line leading-relaxed">instructions</p>
    </article>
  );
}
