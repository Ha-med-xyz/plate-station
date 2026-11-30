import { useState } from "react";
export default function FavouritesPage() {
  const [userInput, setUserInput] = useState('');
  const [favourites, setFavourites] = useState<string[]>([]);

  const addFavourite = (event: { preventDefault: () => void; }) => {
    event.preventDefault();

    const trimmedValue = userInput.trim();
    if (!trimmedValue) return;

    setFavourites([...favourites, trimmedValue]);
    setUserInput(''); // Clears the input field
  };

  return (
    <>
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <h1 className="font-display text-4xl font-extrabold">Favourites</h1>
        <form onSubmit={addFavourite}>
        <input
          type="text"
          placeholder="Add a favourite..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <ul>
        {favourites.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      </div>
    </>
  );
}

  