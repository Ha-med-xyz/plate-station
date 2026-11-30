import { useState } from "react";
export default function SearchPage() {
    const [text, setText] = useState('');
    return (
        <>
            <h1 className="font-display text-4xl font-extrabold">Search recipes</h1>
            <div className="my-6 max-w-2xl">
                <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Enter your search query"
                />
                <p>Search query: {text}</p>
            </div>
        </>
    );
}