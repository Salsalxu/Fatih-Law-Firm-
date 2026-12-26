import { Link } from 'react-router-dom';
import { ArrowRight, Phone } from 'lucide-react';
import { FIRM, SERVICE_GROUPS, LAWYERS } from '../lib/site';
import OfficePanel from '../components/OfficePanel';

export default function Beranda() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <h1 className="max-w-3xl text-4xl font-700 leading-[1.08] tracking-wide text-ivory sm:text-5xl lg:text-6xl">
            Fatih Law Firm &amp; Partner
          </h1>
          <div className="mt-5 h-[3px] w-24 bg-gold" aria-hidden="true" />
          <p
            data-builder-id="hero-subtitle"
            className="mt-6 text-lg font-500 tracking-wide text-gold sm:text-xl"
          >
            Advokat dan Konsultan Hukum
          </p>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Kantor hukum di Kepanjen, Kabupaten Malang, yang menangani bidang litigasi serta
            layanan non-litigasi dan pengurusan perizinan.
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Link
              to="/kontak"
              className="inline-flex items-center justify-center gap-2 border border-gold bg-gold px-6 py-3 text-sm font-600 tracking-wide text-goldink transition-colors hover:border-ivory hover:bg-ivory"
            >
              <Phone size={16} strokeWidth={2.5} aria-hidden="true" />
              Hubungi Kami
            </Link>
            <Link
              to="/layanan"
              className="inline-flex items-center justify-center gap-2 border border-gold bg-transparent px-6 py-3 text-sm font-600 tracking-wide text-gold transition-colors hover:bg-gold hover:text-goldink"
            >
              Bidang Layanan
              <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Ringkasan bidang layanan */}
      <section aria-labelledby="bidang-ringkas" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 id="bidang-ringkas" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
            Bidang Layanan
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />

          <div className="mt-8 grid gap-px border border-accent bg-accent lg:grid-cols-3">
            {SERVICE_GROUPS.map((group) => (
              <article key={group.id} className="bg-panel p-6 sm:p-7">
                <h3 className="text-lg font-600 tracking-wide text-gold sm:text-xl">
                  {group.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted">{group.description}</p>
                <ul className="mt-5 divide-y divide-accent border-t border-accent">
                  {group.items.map((item) => (
                    <li key={item} className="py-2.5 text-sm leading-relaxed text-ivory">
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-7">
            <Link
              to="/layanan"
              className="inline-flex items-center gap-2 text-sm font-600 tracking-wide text-gold transition-colors hover:text-ivory"
            >
              Lihat seluruh bidang layanan
              <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Tim Advokat */}
      <section aria-labelledby="tim-ringkas" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 id="tim-ringkas" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
            Tim Advokat
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />

          <ul className="mt-8 divide-y divide-accent border-y border-accent">
            {LAWYERS.map((lawyer) => (
              <li key={lawyer.name} className="py-6 sm:py-7">
                <p className="text-lg font-600 tracking-wide text-ivory sm:text-xl">
                  {lawyer.name}
                </p>
                <p className="mt-1 text-sm font-500 tracking-wide text-gold">{lawyer.role}</p>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {lawyer.description}
                </p>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <Link
              to="/tim-advokat"
              className="inline-flex items-center gap-2 text-sm font-600 tracking-wide text-gold transition-colors hover:text-ivory"
            >
              Buka halaman Tim Advokat
              <ArrowRight size={15} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <OfficePanel />
    </>
  );
}
