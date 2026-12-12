import Link from "next/link";
import { useRouter } from "next/router";

export default function Navbar({ favouritesCount }) {
  const { pathname } = useRouter();

  const links = [
    { href: "/search", label: "Search" },
    { href: "/favourites", label: "Favorites" }
  ];

  return (
    <header className="bg-[#1f3d2b] text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          PlateStation
        </Link>

        <ul
          id="nav-links"
          className={"flex items-center flex-col gap-1 sm:gap-2 bg-[#1f3d2b]"}
        >
          {links.map(({ href, label }) => {
            const isActive = pathname === href;
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={`flex items-center gap-2 rounded-full px-4 py-2 font-medium transition-colors ${isActive ? "bg-red-800 text-white" : "text-green-300 hover:bg-slate-100"}`}
                >
                  {label}
                  {href === "/favourites" && favouritesCount > 0 && (
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${
                        isActive ? "bg-white text-red-900" : "bg-red-800 text-white"
                      }`}>
                      {favouritesCount}
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
