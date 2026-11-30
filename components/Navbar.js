import Link from "next/link";

export default function Navbar() {

  const links = [
    { href: "/", label: "Home" },
    { href: "/search", label: "Search" },
    { href: "/favourites", label: "Favourites" }
  ];

  return (
    <header className="bg-[#1f3d2b] text-white">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3" aria-label="Main">
        <Link href="/" className="font-display text-2xl font-extrabold tracking-tight">
          PlateStation
        </Link>

        <ul
          id="nav-links"
          className={"absolute inset-x-0 top-14 z-10 flex-col gap-1 bg-[#1f3d2b] px-4 pb-4 md:static md:flex md:flex-row md:gap-2 md:p-0"}
        >
          {links.map(({ href, label }) => {
            return (
              <li key={href}>
                <Link
                  href={href}
                  className="flex items-center gap-2 rounded-full px-4 py-2 font-medium transition-colors hover:bg-white/15"
                >
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
