import { Link, NavLink, Outlet } from 'react-router-dom';
import { Cpu, ShoppingBag } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';

const NAV_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories' },
  { label: 'Wholesale', to: '/wholesale' },
  { label: 'Warranty Check', to: '/warranty-check' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function WebsiteLayout() {
  const itemCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 border-b bg-white/95 backdrop-blur">
        <div className="container flex h-16 items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2.5 font-bold tracking-tight">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Cpu className="h-5 w-5" />
            </span>
            <span>Hargeisa Electronics</span>
          </Link>

          <nav className="hidden md:flex items-center gap-5 text-sm font-medium">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  isActive ? 'text-blue-600' : 'text-slate-600 hover:text-slate-900'
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/cart"
            className="inline-flex items-center gap-2 rounded-lg border px-3 py-1.5 text-sm font-medium hover:bg-slate-100"
          >
            <ShoppingBag className="h-4 w-4" />
            <span>Cart ({itemCount})</span>
          </Link>
        </div>
      </header>

      <main className="flex-1 container py-10">
        <Outlet />
      </main>

      <footer className="border-t bg-white py-6 text-sm text-slate-500">
        <div className="container flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p>Hargeisa Electronics — Retail &amp; Wholesale Storefront</p>
          <p>Hargeisa, Somaliland</p>
        </div>
      </footer>
    </div>
  );
}
