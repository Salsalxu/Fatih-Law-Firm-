import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { FIRM } from '../lib/site';

const LINKS = [
  { to: '/', label: 'Beranda' },
  { to: '/tentang-kami', label: 'Tentang Kami' },
  { to: '/layanan', label: 'Layanan' },
  { to: '/tim-advokat', label: 'Tim Advokat' },
  { to: '/kontak', label: 'Kontak' },
];

export default function Footer() {
  return (
    <footer className="border-t border-accent bg-ink">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <div className="flex items-center gap-3">
              <img
                src={FIRM.logo}
                alt={FIRM.logoAlt}
                className="h-12 w-12 rounded-sm border border-accent object-cover"
              />
              <span className="leading-tight">
                <span className="block text-base font-700 tracking-wide text-ivory">
                  Fatih Law Firm
                </span>
                <span className="block text-[11px] uppercase tracking-[0.18em] text-muted">
                  &amp; Partner
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              {FIRM.subtitle}. Kantor berlokasi di Kepanjen, Kabupaten Malang, Jawa Timur.
            </p>
          </div>

          <nav aria-label="Navigasi footer">
            <h2 className="text-xs font-600 uppercase tracking-[0.16em] text-gold">Halaman</h2>
            <ul className="mt-4 space-y-2">
              {LINKS.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="text-sm text-ivory transition-colors hover:text-gold"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-xs font-600 uppercase tracking-[0.16em] text-gold">Kontak</h2>
            <ul className="mt-4 space-y-3 text-sm text-ivory">
              <li className="flex gap-2">
                <MapPin size={16} className="mt-0.5 shrink-0 text-gold" aria-hidden="true" />
                <span className="leading-relaxed">{FIRM.address}</span>
              </li>
              <li>
                <a
                  href={`tel:+${FIRM.phoneRaw}`}
                  className="tabular-nums transition-colors hover:text-gold"
                >
                  Telepon / WhatsApp: {FIRM.phoneDisplay}
                </a>
              </li>
              <li className="break-words">
                <a href={`mailto:${FIRM.email}`} className="transition-colors hover:text-gold">
                  {FIRM.email}
                </a>
              </li>
              <li className="text-muted">Jam operasional: {FIRM.hours}</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-accent pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {FIRM.name}. Seluruh hak cipta dilindungi.
          </p>
          <p>Situs ini bersifat informasi mengenai kantor dan bidang layanan.</p>
        </div>
      </div>
    </footer>
  );
}
