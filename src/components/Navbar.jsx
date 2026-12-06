import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Aperture, Search } from 'lucide-react' 


const links = [
  { to: "/", label: "الرئيسية", end: true },
  { to: "/blog", label: "المدونة" },
  { to: "/about",label: "من نحن"}
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  const linkClass = ({ isActive }) =>
    `rounded-full px-5 py-2 text-sm font-medium transition ${
      isActive ? "bg-brand text-white" : "text-gray-400 hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-page/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-5">
      <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
  <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/40 text-brand">
    <Aperture size={26} />
  </span>
  <span className="leading-tight">
    <span className="block text-xl font-bold">عدسة</span>
    <span className="block text-xs text-brand/80">عالم التصوير الفوتوغرافي</span>
  </span>
</Link>

        <nav className="hidden gap-1 rounded-full border border-line bg-surface p-1 md:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>
<div className="hidden items-center gap-4 md:flex">
  <Link to="/blog" aria-label="بحث" className="text-gray-400 transition hover:text-white">
    <Search size={20} />
  </Link>
  <Link
    to="/blog"
    className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand/20 transition hover:bg-brand-dark"
  >
    ابدأ القراءة
  </Link>
</div>

        <button className="text-2xl md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? "✕" : "☰"}
        </button>
      </div>

      {isOpen && (
        <nav className="flex flex-col gap-2 border-t border-line p-4 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass} onClick={closeMenu}>
              {l.label}
            </NavLink>
          ))}
        </nav>
      )}
    </header>
  );
}

export default Navbar;