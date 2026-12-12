import Footer from "./Footer"
import Navbar from "./Navbar";

// Wraps every page: navigation on top, page content in the middle, footer at the bottom.
export default function Layout({ children, favouritesCount }) {
  return (
    <div className="flex min-h-screen flex-col bg-amber-50 font-sans text-black">
      <Navbar favouritesCount={favouritesCount} />
      <main id="main" className="mx-auto w-full max-w-6xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        {children}
      </main>
      <Footer />
    </div>
  );
}