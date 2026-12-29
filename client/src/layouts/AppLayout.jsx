import { NavLink, Outlet } from 'react-router-dom';
import {
  BookOpen,
  CalendarDays,
  Heart,
  LayoutDashboard,
  ShoppingCart,
  UserRound,
  PlusCircle,
} from 'lucide-react';
import Navbar from '../components/layout/Navbar';
import BottomNav from '../components/layout/BottomNav';

const sideLinks = [
  { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/my-recipes', icon: BookOpen, label: 'My Recipes' },
  { to: '/recipes/new', icon: PlusCircle, label: 'Add Recipe' },
  { to: '/favorites', icon: Heart, label: 'Favorites' },
  { to: '/planner', icon: CalendarDays, label: 'Meal Planner' },
  { to: '/shopping', icon: ShoppingCart, label: 'Shopping' },
  { to: '/profile', icon: UserRound, label: 'Profile' },
];

export default function AppLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="mx-auto flex w-full max-w-6xl flex-1 gap-6 px-4 py-6 pb-24 md:pb-8">
        <aside className="hidden w-56 shrink-0 md:block">
          <div className="sticky top-24 space-y-1 rounded-2xl border border-cream-dark bg-surface p-3 shadow-[var(--shadow-card)]">
            {sideLinks.map(({ to, icon: Icon, label }) => (
              <NavLink
                key={to}
                to={to}
                className={({ isActive }) =>
                  `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-primary text-white'
                      : 'text-muted hover:bg-cream hover:text-ink'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
          </div>
        </aside>
        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
      <BottomNav />
    </div>
  );
}
