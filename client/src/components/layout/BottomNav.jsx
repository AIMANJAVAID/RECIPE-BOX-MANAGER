import { NavLink } from 'react-router-dom';
import { Compass, Heart, Home, CalendarDays, ShoppingCart } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const items = [
  { to: '/dashboard', icon: Home, label: 'Home', auth: true },
  { to: '/discover', icon: Compass, label: 'Discover' },
  { to: '/favorites', icon: Heart, label: 'Saved', auth: true },
  { to: '/planner', icon: CalendarDays, label: 'Plan', auth: true },
  { to: '/shopping', icon: ShoppingCart, label: 'Shop', auth: true },
];

export default function BottomNav() {
  const { isAuthenticated } = useAuth();
  const links = items.filter((i) => !i.auth || isAuthenticated);

  if (!isAuthenticated) return null;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-cream-dark bg-surface/95 backdrop-blur-md md:hidden">
      <div className="mx-auto flex max-w-lg items-stretch justify-around px-1 pb-[env(safe-area-inset-bottom)]">
        {links.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-w-[3.5rem] flex-col items-center gap-0.5 px-2 py-2 text-[11px] font-medium ${
                isActive ? 'text-primary' : 'text-muted'
              }`
            }
          >
            <Icon className="h-5 w-5" />
            {label}
          </NavLink>
        ))}
      </div>
    </nav>
  );
}
