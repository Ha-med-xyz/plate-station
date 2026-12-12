import { useRouter } from "next/router";
import SearchBar from "@/components/SearchBar";

export default function HomePage( {favourites, toggleFavourite} ) {
  const router = useRouter();
  return (
    <>
      <section className="text-shadow-xs rounded-full *:mb-12 bg-[#f3d066] p-6 sm:p-12">
        <h1 className="max-w-4xl font-display text-4xl font-extrabold leading-tight sm:text-6xl px-20">
          What's your craving this week?
        </h1>
        <p className="px-20 *:mt-3 max-w-xl text-lg items-center">
          Search through hundreds of recipes, save the ones you love and drop them into a weekly plan.
        </p>
        <div className="px-20 mt-6 max-w-2xl">
          <SearchBar onSearch={(q) => router.push(`/search?q=${encodeURIComponent(q)}`)} />
        </div>
      </section>
    </>
  );
}
