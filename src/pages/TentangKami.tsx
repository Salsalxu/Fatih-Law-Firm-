import { FIRM, VALUES } from '../lib/site';
import PageHeader from '../components/PageHeader';
import OfficePanel from '../components/OfficePanel';

export default function TentangKami() {
  return (
    <>
      <PageHeader
        title="Tentang Kami"
        description="Profil singkat, visi, misi, dan nilai kerja Fatih Law Firm & Partner."
      />

      <section aria-labelledby="profil" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 id="profil" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
            Profil Singkat
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />
          <div className="mt-7 max-w-3xl space-y-4 text-base leading-relaxed text-muted sm:text-lg">
            <p>
              Fatih Law Firm &amp; Partner adalah kantor hukum yang berkedudukan di Kepanjen,
              Kabupaten Malang, Jawa Timur. Kantor memberikan layanan hukum sebagai advokat dan
              konsultan hukum.
            </p>
            <p>
              Layanan kantor meliputi pendampingan perkara litigasi, layanan non-litigasi seperti
              legal drafting, legal opinion, dan konsultasi hukum, serta pengurusan perizinan
              badan hukum.
            </p>
            <p>
              Setiap permohonan bantuan hukum ditelaah terlebih dahulu bersama pihak yang
              berkepentingan untuk menentukan langkah hukum yang sesuai dengan ketentuan yang
              berlaku.
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="visi-misi" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 id="visi-misi" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
            Visi dan Misi
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />

          <div className="mt-8 grid gap-px border border-accent bg-accent lg:grid-cols-2">
            <article className="bg-panel p-6 sm:p-8">
              <h3 className="text-lg font-600 tracking-wide text-gold sm:text-xl">Visi</h3>
              <p className="mt-4 text-base leading-relaxed text-ivory">
                Menjadi kantor hukum yang dapat diandalkan masyarakat dalam memperoleh pemahaman
                dan pendampingan hukum yang jelas, tertib, dan sesuai ketentuan yang berlaku.
              </p>
            </article>

            <article className="bg-panel p-6 sm:p-8">
              <h3 className="text-lg font-600 tracking-wide text-gold sm:text-xl">Misi</h3>
              <ul className="mt-4 divide-y divide-accent border-t border-accent">
                <li className="py-3 text-sm leading-relaxed text-ivory sm:text-base">
                  Memberikan penjelasan hukum yang mudah dipahami kepada setiap pihak yang
                  berkonsultasi.
                </li>
                <li className="py-3 text-sm leading-relaxed text-ivory sm:text-base">
                  Menangani perkara dan dokumen hukum secara tertib sesuai prosedur yang berlaku.
                </li>
                <li className="py-3 text-sm leading-relaxed text-ivory sm:text-base">
                  Menjaga kerahasiaan informasi dan dokumen yang disampaikan klien.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section aria-labelledby="nilai-kerja" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8 sm:py-16">
          <h2 id="nilai-kerja" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
            Nilai Kerja
          </h2>
          <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />

          <dl className="mt-8 grid gap-x-10 gap-y-7 sm:grid-cols-2">
            {VALUES.map((value) => (
              <div key={value.title} className="border-l-2 border-accent pl-5">
                <dt className="text-base font-600 tracking-wide text-gold sm:text-lg">
                  {value.title}
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-muted sm:text-base">
                  {value.text}
                </dd>
              </div>
            ))}
          </dl>

          <p className="mt-10 max-w-3xl border-t border-accent pt-6 text-sm leading-relaxed text-muted">
            Kantor beralamat di {FIRM.address}. Informasi lebih lanjut dapat disampaikan melalui
            telepon atau WhatsApp {FIRM.phoneDisplay}.
          </p>
        </div>
      </section>

      <OfficePanel />
    </>
  );
}
