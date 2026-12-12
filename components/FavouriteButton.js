export default function FavouriteButton({ saved, onToggle, className = "" }) {
  return (
    <button
      onClick={onToggle}
      aria-pressed={saved}
      className={`rounded-full px-4 py-1.5 text-sm font-bold ring-2 transition-colors ${
        saved ? "bg-red text-white" : "bg-white text-red-500 hover:bg-red-500/10"
      } ${className}`}
    >
      {saved ? "Saved" : "Save"}
    </button>
  );
}