export const FIRM = {
  name: 'Fatih Law Firm & Partner',
  shortName: 'Fatih Law Firm',
  subtitle: 'Advokat dan Konsultan Hukum',
  logo: 'https://ai.zenhosta.com/api/media/web-ai/users/4474ee7e-9248-4470-b8f8-a3b7931288f3/f0984394-ba4b-4327-9de2-041958ec6f0d.jpg',
  logoAlt: 'Logo Fatih Law Firm & Partner',
  address:
    'Jl. Sidomulyo, RT 1 RW 3, Ngadilangkung, Kec. Kepanjen, Kabupaten Malang, Jawa Timur 65163',
  phoneDisplay: '085755094586',
  phoneRaw: '6285755094586',
  email: 'rischylawfirm@gmail.com',
  hours: 'Setiap hari, 24 jam',
  mapsLink: 'https://share.google/WEFLDRVrujYaple3C',
  mapsEmbed:
    'https://www.google.com/maps?q=Ngadilangkung%2C%20Kepanjen%2C%20Kabupaten%20Malang%2C%20Jawa%20Timur%2065163&output=embed',
  waLink: 'https://wa.me/6285755094586',
};

export type ServiceGroup = {
  id: string;
  title: string;
  description: string;
  items: string[];
};

export const SERVICE_GROUPS: ServiceGroup[] = [
  {
    id: 'litigasi',
    title: 'Litigasi',
    description:
      'Pendampingan dan perwakilan hukum dalam penyelesaian perkara di luar maupun di dalam pengadilan.',
    items: [
      'Perkara pidana',
      'Perkara perdata',
      'Hubungan industrial',
      'Waris dan sengketa tanah (perdata dan pidana)',
      'Tata usaha negara',
      'Perbankan, asuransi, dan lainnya',
    ],
  },
  {
    id: 'non-litigasi',
    title: 'Non-Litigasi',
    description:
      'Layanan hukum di luar jalur pengadilan untuk kebutuhan dokumen hukum dan pendapat hukum tertulis.',
    items: [
      'Legal drafting (penyusunan dan telaah dokumen hukum)',
      'Legal opinion (pendapat hukum tertulis)',
      'Konsultasi hukum',
    ],
  },
  {
    id: 'perizinan',
    title: 'Pengurusan Perizinan',
    description:
      'Pendampingan pengurusan badan hukum dan perizinan sesuai ketentuan yang berlaku.',
    items: [
      'PT / Perseroan',
      'CV / Firma',
      'Yayasan',
      'Koperasi',
      'Perkumpulan / Ormas',
      'Perizinan lainnya',
    ],
  },
];

export type Lawyer = {
  name: string;
  role: string;
  description: string;
};

export const LAWYERS: Lawyer[] = [
  {
    name: 'Adv. Rischy Eka, S.H., M.H. (C)',
    role: 'Advokat dan Konsultan Hukum',
    description:
      'Advokat dan Konsultan Hukum di Fatih Law Firm & Partner. Menangani perkara litigasi serta layanan non-litigasi.',
  },
];

export const VALUES: { title: string; text: string }[] = [
  {
    title: 'Keterbukaan',
    text: 'Setiap langkah hukum dijelaskan dengan bahasa yang mudah dipahami, termasuk pilihan dan konsekuensinya.',
  },
  {
    title: 'Kerahasiaan',
    text: 'Informasi dan dokumen yang disampaikan klien dijaga sesuai kewajiban profesi advokat.',
  },
  {
    title: 'Ketelitian',
    text: 'Setiap perkara dan dokumen ditelaah berdasarkan ketentuan hukum yang berlaku.',
  },
  {
    title: 'Keadilan',
    text: 'Layanan diberikan secara setara tanpa membedakan latar belakang klien.',
  },
];
