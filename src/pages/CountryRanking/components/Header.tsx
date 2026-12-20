
import { Link, NavLink } from "react-router-dom";

function Header() {
  const navClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-lg px-4 py-2 text-sm font-medium transition ${
      isActive
        ? "bg-emerald-500/10 text-emerald-400"
        : "text-slate-400 hover:text-white"
    }`;

  return (
    <header className="flex items-center justify-between border-b border-slate-800 py-4">
      <Link to="/" className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500/10 text-2xl">
          🌍
        </div>

        <div>
          <h1 className="text-lg font-bold text-white">
            World<span className="text-emerald-400">Ranks</span>
          </h1>
          <p className="text-[10px] uppercase tracking-widest text-slate-500">
            Explore the world
          </p>
        </div>
      </Link>

      <nav className="flex items-center gap-1 sm:gap-3">
        <NavLink to="/" end className={navClass}>
          Home
        </NavLink>

        <NavLink to="/countries" className={navClass}>
          Countries
        </NavLink>
      </nav>
    </header>
  );
}

export default Header;
