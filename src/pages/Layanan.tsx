import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SERVICE_GROUPS } from '../lib/site';
import PageHeader from '../components/PageHeader';
import OfficePanel from '../components/OfficePanel';

export default function Layanan() {
  return (
    <>
      <PageHeader
        title="Layanan"
        description="Bidang layanan Fatih Law Firm & Partner dikelompokkan menjadi litigasi, non-litigasi, dan pengurusan perizinan."
      />

      <section aria-label="Kelompok layanan" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="space-y-px border border-accent bg-accent">
            {SERVICE_GROUPS.map((group) => (
              <article key={group.id} id={group.id} className="bg-panel p-6 sm:p-8">
                <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                  <h2 className="text-xl font-700 tracking-wide text-ivory sm:text-2xl">
                    {group.title}
                  </h2>
                  <span className="inline-flex w-fit items-center border border-accent bg-accent px-3 py-1 text-xs font-500 uppercase tracking-[0.16em] text-gold">
                    {group.items.length} bidang
                  </span>
                </div>
                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
                  {group.description}
                </p>

                <ul className="mt-6 divide-y divide-accent border-t border-accent">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 py-3 text-sm leading-relaxed text-ivory sm:text-base"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-gold"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="mt-10 border border-accent bg-panel p-6 sm:p-8">
            <h2 className="text-lg font-600 tracking-wide text-ivory sm:text-xl">
              Menyampaikan Permohonan Bantuan Hukum
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              Permohonan dapat disampaikan dengan menjelaskan pokok persoalan secara singkat
              beserta dokumen pendukung yang ada. Kantor akan memberikan penjelasan mengenai
              langkah hukum yang dapat ditempuh.
            </p>
            <Link
              to="/kontak"
              className="mt-6 inline-flex items-center gap-2 border border-gold bg-gold px-5 py-3 text-sm font-600 tracking-wide text-goldink transition-colors hover:border-ivory hover:bg-ivory"
            >
              Hubungi Kami
              <ArrowRight size={16} strokeWidth={2.5} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <OfficePanel />
    </>
  );
}
