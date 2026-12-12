import { useRouter } from "next/router";
import SearchBar from "@/components/SearchBar";
import StatusMessage from "@/components/StatusMessage";

export default function SearchPage({ favourites, toggleFavourite }) {
    const router = useRouter();
    const query = typeof router.query.q === "string" ? router.query.q : "";

    const goToSearch = (q) => router.push(`/search?q=${encodeURIComponent(q)}`);

    let content;
    if (!router.isReady) {
        content = <StatusMessage type="loading" title="Loading…" />;
    } else if (!query) {
        content = (
            <StatusMessage title="Start with a dish or ingredient">
                Results will show up here.
            </StatusMessage>
        );
    } else {
        content = (
            <div className="rounded-lg border border-dashed p-8 text-center">
                <p className="text-lg">
                    Placeholder results for: <span className="font-bold">“{query}”</span>
                </p>
            </div>
        );
    }

    return (
        <>
            <h1 className="font-display text-4xl font-extrabold">Search recipes</h1>
            <div className="my-6 max-w-2xl">
                <SearchBar key={query} initialValue={query} onSearch={goToSearch} />
            </div>
            {content}
        </>
    );
}