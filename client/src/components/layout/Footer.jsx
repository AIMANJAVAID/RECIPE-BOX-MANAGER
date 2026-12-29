import { ChefHat } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-cream-dark bg-primary text-cream">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <ChefHat className="h-5 w-5 text-accent" />
          <div>
            <p className="font-semibold">RECIPEBOX</p>
            <p className="text-sm text-cream/70">Your personal cooking companion</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-cream/80">
          <Link to="/discover" className="hover:text-accent">
            Discover
          </Link>
          <Link to="/register" className="hover:text-accent">
            Join free
          </Link>
        </div>
      </div>
    </footer>
  );
}
