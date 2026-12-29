import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ChefHat } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import Button from '../common/Button';

const links = [
  { to: '/discover', label: 'Discover' },
  { to: '/dashboard', label: 'Dashboard', auth: true },
  { to: '/planner', label: 'Planner', auth: true },
  { to: '/shopping', label: 'Shopping', auth: true },
];

export default function Navbar() {
  const { isAuthenticated, user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  const visible = links.filter((l) => !l.auth || isAuthenticated);

  return (
    <header className="sticky top-0 z-40 border-b border-cream-dark/80 bg-cream/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-primary">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white shadow-[0_4px_0_#24362d]">
            <ChefHat className="h-5 w-5" />
          </span>
          <span className="text-lg tracking-tight">RECIPEBOX</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {visible.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `rounded-xl px-3 py-2 text-sm font-medium transition ${
                  isActive ? 'bg-primary/10 text-primary' : 'text-muted hover:text-ink'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {isAuthenticated ? (
            <>
              <Link to="/profile" className="text-sm font-medium text-ink hover:text-primary">
                {user?.name?.split(' ')[0]}
              </Link>
              <Button variant="outline" size="sm" onClick={logout}>
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to="/register">
                <Button size="sm">Sign up</Button>
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          className="rounded-xl p-2 text-ink md:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-cream-dark bg-surface px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {visible.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-cream"
              >
                {link.label}
              </NavLink>
            ))}
            {isAuthenticated ? (
              <>
                <Link to="/profile" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm">
                  Profile
                </Link>
                <button
                  type="button"
                  className="rounded-xl px-3 py-2.5 text-left text-sm text-secondary"
                  onClick={() => {
                    logout();
                    setOpen(false);
                  }}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm">
                  Login
                </Link>
                <Link to="/register" onClick={() => setOpen(false)} className="rounded-xl px-3 py-2.5 text-sm font-semibold text-primary">
                  Sign up
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
