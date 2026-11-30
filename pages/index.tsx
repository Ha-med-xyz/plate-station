import Image from "next/image";

export default function HomePage() {
  return (
    <>
          <section className="text-shadow-xs mb-12 rounded-3xl bg-[#f5c842] p-6 sm:p-12">
            <h1 className="max-w-2xl font-display text-4xl font-extrabold leading-tight sm:text-6xl">
              What's your craving this week?
            </h1>
            <p className="mt-3 max-w-xl text-lg">
              Search through hundreds of recipes, save the ones you love and drop them into a weekly plan.
            </p>
            <div className="mt-6 max-w-2xl">
            </div>
          </section>
        </>
  );
}
