import { LAWYERS } from '../lib/site';
import PageHeader from '../components/PageHeader';
import OfficePanel from '../components/OfficePanel';

export default function TimAdvokat() {
  return (
    <>
      <PageHeader
        title="Tim Advokat"
        description="Nama dan keterangan advokat yang bertugas di Fatih Law Firm & Partner."
      />

      <section aria-label="Daftar advokat" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <ul className="divide-y divide-accent border-y border-accent">
            {LAWYERS.map((lawyer) => (
              <li key={lawyer.name} className="py-8 sm:py-10">
                <h2 className="text-xl font-700 tracking-wide text-ivory sm:text-2xl">
                  {lawyer.name}
                </h2>
                <p className="mt-2 text-sm font-500 tracking-wide text-gold sm:text-base">
                  {lawyer.role}
                </p>
                <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted">
                  {lawyer.description}
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-8 max-w-3xl text-sm leading-relaxed text-muted">
            Keterangan lebih lanjut mengenai penanganan perkara dapat ditanyakan langsung melalui
            kontak kantor.
          </p>
        </div>
      </section>

      <OfficePanel />
    </>
  );
}
