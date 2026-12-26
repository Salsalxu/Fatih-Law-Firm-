import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { FIRM } from '../lib/site';

export default function OfficePanel() {
  return (
    <section aria-labelledby="panel-kantor" className="border-t border-accent bg-panel">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8 sm:py-12">
        <h2
          id="panel-kantor"
          className="text-xl font-700 tracking-wide text-ivory sm:text-2xl"
        >
          Kantor Fatih Law Firm &amp; Partner
        </h2>
        <div className="mt-1 h-[2px] w-16 bg-gold" aria-hidden="true" />

        <dl className="mt-7 grid gap-x-10 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-accent bg-accent/40 text-gold">
              <MapPin size={17} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">Alamat</dt>
              <dd className="mt-1 text-sm leading-relaxed text-ivory">{FIRM.address}</dd>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-accent bg-accent/40 text-gold">
              <Phone size={17} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                Telepon / WhatsApp
              </dt>
              <dd className="mt-1 text-sm text-ivory">
                <a
                  href={`tel:+${FIRM.phoneRaw}`}
                  className="tabular-nums underline decoration-accent underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                >
                  {FIRM.phoneDisplay}
                </a>
              </dd>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-accent bg-accent/40 text-gold">
              <Mail size={17} aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">Email</dt>
              <dd className="mt-1 break-words text-sm text-ivory">
                <a
                  href={`mailto:${FIRM.email}`}
                  className="underline decoration-accent underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                >
                  {FIRM.email}
                </a>
              </dd>
            </div>
          </div>

          <div className="flex gap-3">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center border border-accent bg-accent/40 text-gold">
              <Clock size={17} aria-hidden="true" />
            </span>
            <div>
              <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                Jam Operasional
              </dt>
              <dd className="mt-1 text-sm text-ivory">{FIRM.hours}</dd>
            </div>
          </div>
        </dl>
      </div>
    </section>
  );
}
