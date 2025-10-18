// src/components/Navbar.jsx
export default function Navbar() {
  const menu = [
    "Home",
    "About Us",
    "Products",
    "Testimonials",
    "Blog",
    "Contact Us",
  ];
  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2">
          <img src="/assets/logo.svg" alt="Infinity Hub" className="h-6 w-6" />
          <span className="text-xl font-semibold">Infinity Hub</span>
        </a>

        <nav className="hidden md:flex gap-6 text-sm">
          {menu.map((m) => (
            <a key={m} href="#" className="hover:text-purple-600">
              {m}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button className="text-sm">Sign In</button>
          <button className="text-sm px-4 py-2 rounded-lg bg-yellow-400 hover:brightness-95">
            Sign Up
          </button>
        </div>
      </div>
    </header>
  );
}
