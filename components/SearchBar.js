import { useState } from "react";

export default function SearchBar({ initialValue = "", onSearch }) {
    const [text, setText] = useState(initialValue);
    const [error, setError] = useState("");

    const handleSubmit = (event) => {
        event.preventDefault();
        const trimmed = text.trim();
        if (!trimmed) return setError("Type a dish or ingredient to search.");
        setError("");
        onSearch(trimmed);
    };

    return (
        <form onSubmit={handleSubmit} role="search" className="w-full">
            <label htmlFor="recipe-search" className="sr-only">
                Search recipes
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
                <input
                    id="recipe-search"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    className="flex-1 rounded-full border-2 bg-white px-5 py-3 text-lg"
                />
                <button className="rounded-full px-7 py-3 text-lg font-bold text-white">
                    Search
                </button>
            </div>
            {error && <p role="alert" className="mt-2 pl-2 text-red-500">{error}</p>}
        </form>
    );
}