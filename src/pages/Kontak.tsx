import { useState } from 'react';
import { MapPin, Phone, Mail, Clock, ExternalLink, Send } from 'lucide-react';
import { FIRM } from '../lib/site';
import PageHeader from '../components/PageHeader';
import OfficePanel from '../components/OfficePanel';

type Errors = { nama?: string; telepon?: string; pesan?: string };

export default function Kontak() {
  const [nama, setNama] = useState('');
  const [telepon, setTelepon] = useState('');
  const [topik, setTopik] = useState('Konsultasi umum');
  const [pesan, setPesan] = useState('');
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  function validate(): Errors {
    const next: Errors = {};
    if (nama.trim().length < 2) next.nama = 'Mohon isi nama lengkap Anda.';
    const digits = telepon.replace(/[^0-9]/g, '');
    if (digits.length < 9) next.telepon = 'Nomor telepon minimal 9 angka.';
    if (pesan.trim().length < 10) next.pesan = 'Mohon jelaskan pokok persoalan minimal 10 karakter.';
    return next;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate();
    setErrors(next);
    if (Object.keys(next).length > 0) {
      setSent(false);
      return;
    }

    const text = [
      `Nama: ${nama.trim()}`,
      `Nomor telepon: ${telepon.trim()}`,
      `Topik: ${topik}`,
      '',
      'Pokok persoalan:',
      pesan.trim(),
    ].join('\n');

    window.open(`${FIRM.waLink}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    setSent(true);
  }

  const inputClass =
    'mt-2 w-full border border-accent bg-ink px-4 py-3 text-sm text-ivory placeholder:text-muted/70 focus:border-gold focus:outline-none';

  return (
    <>
      <PageHeader
        title="Kontak"
        description="Alamat kantor, nomor telepon dan WhatsApp, email, jam operasional, serta formulir penyampaian pesan."
      />

      <section aria-labelledby="data-kontak" className="border-b border-accent bg-ink">
        <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-2 lg:gap-14">
            {/* Data kontak */}
            <div>
              <h2 id="data-kontak" className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
                Data Kantor
              </h2>
              <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />

              <dl className="mt-7 divide-y divide-accent border-y border-accent">
                <div className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-accent bg-accent text-gold">
                    <MapPin size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                      Alamat
                    </dt>
                    <dd className="mt-1 text-sm leading-relaxed text-ivory sm:text-base">
                      {FIRM.address}
                    </dd>
                    <dd className="mt-2">
                      <a
                        href={FIRM.mapsLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-sm font-500 text-gold transition-colors hover:text-ivory"
                      >
                        Buka lokasi di Google Maps
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-accent bg-accent text-gold">
                    <Phone size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                      Telepon / WhatsApp
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm sm:text-base">
                      <a
                        href={`tel:+${FIRM.phoneRaw}`}
                        className="tabular-nums text-ivory underline decoration-accent underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                      >
                        {FIRM.phoneDisplay}
                      </a>
                      <a
                        href={FIRM.waLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-gold underline decoration-accent underline-offset-4 transition-colors hover:text-ivory"
                      >
                        Kirim pesan WhatsApp
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-accent bg-accent text-gold">
                    <Mail size={18} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                      Email
                    </dt>
                    <dd className="mt-1 break-words text-sm sm:text-base">
                      <a
                        href={`mailto:${FIRM.email}`}
                        className="text-ivory underline decoration-accent underline-offset-4 transition-colors hover:text-gold hover:decoration-gold"
                      >
                        {FIRM.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex gap-4 py-5">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center border border-accent bg-accent text-gold">
                    <Clock size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <dt className="text-xs font-500 uppercase tracking-[0.16em] text-muted">
                      Jam Operasional
                    </dt>
                    <dd className="mt-1 text-sm text-ivory sm:text-base">{FIRM.hours}</dd>
                  </div>
                </div>
              </dl>

              {/* Peta */}
              <div className="mt-8 border border-accent bg-panel">
                <iframe
                  title="Peta lokasi Fatih Law Firm & Partner, Ngadilangkung, Kepanjen, Kabupaten Malang"
                  src={FIRM.mapsEmbed}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full border-0 grayscale-[35%] sm:h-80"
                />
                <div className="flex flex-col gap-2 border-t border-accent px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-xs leading-relaxed text-muted">
                    Peta lokasi kantor di Ngadilangkung, Kec. Kepanjen.
                  </p>
                  <a
                    href={FIRM.mapsLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-600 text-gold transition-colors hover:text-ivory"
                  >
                    Tautan lokasi
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Formulir */}
            <div>
              <h2 className="text-2xl font-700 tracking-wide text-ivory sm:text-3xl">
                Kirim Pesan
              </h2>
              <div className="mt-4 h-[2px] w-16 bg-gold" aria-hidden="true" />
              <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                Isi formulir berikut. Pesan akan dibuka di WhatsApp kantor untuk diteruskan kepada
                kami.
              </p>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="mt-7 border border-accent bg-panel p-5 sm:p-7"
              >
                <div>
                  <label htmlFor="nama" className="text-sm font-500 tracking-wide text-ivory">
                    Nama lengkap
                  </label>
                  <input
                    id="nama"
                    name="nama"
                    type="text"
                    value={nama}
                    onChange={(e) => setNama(e.target.value)}
                    placeholder="Contoh: Ahmad Fauzi"
                    aria-invalid={Boolean(errors.nama)}
                    aria-describedby={errors.nama ? 'nama-error' : undefined}
                    className={inputClass}
                  />
                  {errors.nama && (
                    <p id="nama-error" className="mt-2 text-xs text-gold">
                      {errors.nama}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label htmlFor="telepon" className="text-sm font-500 tracking-wide text-ivory">
                    Nomor telepon
                  </label>
                  <input
                    id="telepon"
                    name="telepon"
                    type="tel"
                    inputMode="tel"
                    value={telepon}
                    onChange={(e) => setTelepon(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    aria-invalid={Boolean(errors.telepon)}
                    aria-describedby={errors.telepon ? 'telepon-error' : undefined}
                    className={inputClass}
                  />
                  {errors.telepon && (
                    <p id="telepon-error" className="mt-2 text-xs text-gold">
                      {errors.telepon}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label htmlFor="topik" className="text-sm font-500 tracking-wide text-ivory">
                    Topik
                  </label>
                  <select
                    id="topik"
                    name="topik"
                    value={topik}
                    onChange={(e) => setTopik(e.target.value)}
                    className={inputClass}
                  >
                    <option>Konsultasi umum</option>
                    <option>Perkara litigasi</option>
                    <option>Layanan non-litigasi</option>
                    <option>Pengurusan perizinan</option>
                  </select>
                </div>

                <div className="mt-5">
                  <label htmlFor="pesan" className="text-sm font-500 tracking-wide text-ivory">
                    Pokok persoalan
                  </label>
                  <textarea
                    id="pesan"
                    name="pesan"
                    rows={5}
                    value={pesan}
                    onChange={(e) => setPesan(e.target.value)}
                    placeholder="Uraikan pokok persoalan secara singkat."
                    aria-invalid={Boolean(errors.pesan)}
                    aria-describedby={errors.pesan ? 'pesan-error' : undefined}
                    className={`${inputClass} resize-y`}
                  />
                  {errors.pesan && (
                    <p id="pesan-error" className="mt-2 text-xs text-gold">
                      {errors.pesan}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-7 inline-flex w-full items-center justify-center gap-2 border border-gold bg-gold px-6 py-3 text-sm font-600 tracking-wide text-goldink transition-colors hover:border-ivory hover:bg-ivory sm:w-auto"
                >
                  <Send size={16} strokeWidth={2.5} aria-hidden="true" />
                  Kirim ke WhatsApp
                </button>

                {sent && (
                  <p
                    role="status"
                    className="mt-5 border border-accent bg-accent/50 px-4 py-3 text-sm leading-relaxed text-ivory"
                  >
                    Pesan telah disiapkan di WhatsApp. Bila jendela WhatsApp tidak terbuka
                    otomatis, kirim ulang atau hubungi {FIRM.phoneDisplay} secara langsung.
                  </p>
                )}

                <p className="mt-5 text-xs leading-relaxed text-muted">
                  Formulir ini tidak menyimpan data pada situs. Pesan hanya diteruskan ke WhatsApp
                  kantor.
                </p>
              </form>
            </div>
          </div>
        </div>
      </section>

      <OfficePanel />
    </>
  );
}
