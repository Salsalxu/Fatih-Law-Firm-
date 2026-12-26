import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Phone } from 'lucide-react';
import { FIRM } from '../lib/site';

const NAV = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/tim-advokat', label: 'Tim Advokat' },
  { to: '/kontak', label: 'Kontak' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-accent bg-ink/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link to="/" className="flex items-center gap-3" aria-label={`${FIRM.name} — Beranda`}>
          <img
            src={FIRM.logo}
            alt={FIRM.logoAlt}
            className="h-11 w-11 shrink-0 rounded-sm border border-accent object-cover"
          />
          <span className="leading-tight">
            <span className="block text-base font-700 tracking-wide text-ivory sm:text-lg">
              Fatih Law Firm
            </span>
            <span className="block text-[11px] font-400 uppercase tracking-[0.18em] text-muted">
              &amp; Partner
            </span>
          </span>
        </Link>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigasi utama">
          {NAV.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                [
                  'border-b-2 px-3 py-2 text-sm font-500 tracking-wide transition-colors',
                  isActive
                    ? 'border-gold text-gold'
                    : 'border-transparent text-ivory hover:border-accent hover:text-gold',
                ].join(' ')
              }
            >
              {item.label}
            </NavLink>
          ))}
          <a
            href={`tel:+${FIRM.phoneRaw}`}
            className="ml-3 inline-flex items-center gap-2 border border-gold bg-gold px-4 py-2 text-sm font-600 text-goldink transition-colors hover:bg-ivory hover:border-ivory"
          >
            <Phone size={15} strokeWidth={2.5} aria-hidden="true" />
            Hubungi Kami
          </a>
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center justify-center border border-accent p-2 text-ivory transition-colors hover:border-gold hover:text-gold lg:hidden"
          aria-expanded={open}
          aria-controls="menu-mobile"
          aria-label={open ? 'Tutup menu' : 'Buka menu'}
        >
          {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {open && (
        <div id="menu-mobile" className="border-t border-accent bg-panel lg:hidden">
          <nav className="mx-auto max-w-6xl px-5 py-2 sm:px-8" aria-label="Navigasi seluler">
            {NAV.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  [
                    'block border-b border-accent px-1 py-3 text-base font-500 tracking-wide transition-colors',
                    isActive ? 'text-gold' : 'text-ivory hover:text-gold',
                  ].join(' ')
                }
              >
                {item.label}
              </NavLink>
            ))}
            <a
              href={`tel:+${FIRM.phoneRaw}`}
              className="my-4 flex items-center justify-center gap-2 border border-gold bg-gold px-4 py-3 text-sm font-600 text-goldink"
            >
              <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
              Telepon {FIRM.phoneDisplay}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
