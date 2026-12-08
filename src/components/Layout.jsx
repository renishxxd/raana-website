import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { brand, contact } from '../config/brand';

const links = [
  ['/', 'Home'],
  ['/shirts', 'Shirts'],
  ['/dhotis', 'Dhotis'],
  ['/about', 'About'],
  ['/craft', 'Our Craft'],
  ['/retail', 'Presence'],
  ['/contact', 'Contact'],
];

export default function Layout() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setOpen(false);
    window.scrollTo(0, 0);
  }, [pathname]);

  const nav = links.map(([to, label]) => (
    <NavLink
      key={to}
      to={to}
      onClick={() => setOpen(false)}
      className={({ isActive }) =>
        `py-2 text-sm tracking-wide transition hover:text-maroon ${
          isActive ? 'text-maroon underline decoration-gold underline-offset-8' : ''
        }`
      }
    >
      {label}
    </NavLink>
  ));

  return (
    <>
      <header className="sticky top-0 z-20 bg-ivory/95 backdrop-blur-sm">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex flex-col leading-none">
            <span className="font-serif text-3xl tracking-[.28em] text-maroon">{brand.name}</span>
            <span className="mt-1 text-[10px] uppercase tracking-[.32em] text-gold">{brand.identity}</span>
          </Link>
          <nav className="hidden gap-7 md:flex" aria-label="Primary navigation">{nav}</nav>
          <button
            className="p-2 text-maroon md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
        {open && (
          <nav className="flex flex-col border-t border-gold/30 px-5 pb-4 md:hidden" aria-label="Mobile navigation">
            {nav}
          </nav>
        )}
        <div className="zari" />
      </header>

      <main><Outlet /></main>

      <footer className="bg-brown text-ivory">
        <div className="zari" />
        <div className="wrap">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="font-serif text-3xl tracking-[.28em]">{brand.name}</p>
              <p className="mt-1 text-xs uppercase tracking-[.28em] text-gold">
                {brand.identity} · {brand.specialty}
              </p>
              <p className="mt-4 font-serif italic text-ivory/90">"{brand.quote}"</p>
            </div>
            <div className="text-sm text-ivory/85 md:text-right">
              <p className="font-medium text-ivory">{brand.company}</p>
              <p>11, Nehru Nagar, Pallipalayam, Erode – 638006, Tamil Nadu</p>
              <p className="mt-2">
                {contact.phones.map((num, i) => (
                  <span key={num}>
                    {i > 0 && ' / '}
                    <a className="underline decoration-gold/60 hover:text-gold" href={`tel:+91${num}`}>
                      {num}
                    </a>
                  </span>
                ))}
              </p>
            </div>
          </div>
          <nav className="mt-8 flex flex-wrap gap-x-6 gap-y-2 border-t border-gold/20 pt-4 text-sm text-ivory/90" aria-label="Footer navigation">
            {links.map(([to, label]) => (
              <NavLink key={to} to={to} className="hover:text-gold">
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
