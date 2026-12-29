import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays, Heart, ShoppingCart, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import { useAuth } from '../context/AuthContext';

export default function Home() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="space-y-16">
      <section className="relative overflow-hidden rounded-[1.75rem] bg-primary px-6 py-14 text-cream shadow-[var(--shadow-soft)] sm:px-10 sm:py-20">
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              'radial-gradient(circle at 80% 20%, #e8b86d 0%, transparent 40%), radial-gradient(circle at 10% 90%, #d97745 0%, transparent 35%)',
          }}
        />
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative max-w-xl"
        >
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-accent">
            Modern Desi Kitchen
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl">
            RECIPEBOX
          </h1>
          <p className="mt-4 text-lg text-cream/85">
            Discover, save, and plan Pakistani-friendly recipes — then shop smarter for every meal.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/discover">
              <Button variant="accent" size="lg">
                Explore recipes <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to={isAuthenticated ? '/dashboard' : '/register'}>
              <Button variant="outline" size="lg" className="border-cream/30 bg-transparent text-cream hover:bg-white/10">
                {isAuthenticated ? 'Open dashboard' : 'Start free'}
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            icon: Sparkles,
            title: 'Discover local flavors',
            text: 'Browse desi breakfasts, budget meals, and quick weeknight plates.',
          },
          {
            icon: CalendarDays,
            title: 'Plan your week',
            text: 'Slot breakfast, lunch, and dinner so cooking feels intentional.',
          },
          {
            icon: ShoppingCart,
            title: 'Shop with a list',
            text: 'Generate grocery lists from recipes and tick items as you go.',
          },
        ].map((item, i) => (
          <motion.div
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="rounded-2xl border border-cream-dark bg-surface p-6 shadow-[var(--shadow-card)]"
          >
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-cream text-primary">
              <item.icon className="h-5 w-5" />
            </div>
            <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
            <p className="mt-2 text-sm text-muted">{item.text}</p>
          </motion.div>
        ))}
      </section>

      <section className="rounded-2xl border border-cream-dark bg-surface p-8 text-center shadow-[var(--shadow-card)]">
        <Heart className="mx-auto h-8 w-8 text-secondary" />
        <h2 className="mt-3 text-2xl font-semibold text-ink">Cook with confidence</h2>
        <p className="mx-auto mt-2 max-w-md text-muted">
          Built for students, busy professionals, and young families across Pakistan.
        </p>
        <Link to="/discover" className="mt-6 inline-block">
          <Button>Browse the kitchen</Button>
        </Link>
      </section>
    </div>
  );
}
