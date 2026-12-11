import kabahImg from '../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import nabawiImg from '../assets/images/masjid_nabawi_medina_1794477014619.jpg';
import galeriThawafImg from '../assets/images/galeri_thawaf_kabah_1796942181672.jpg';
import galeriPayungNabawiImg from '../assets/images/galeri_payung_nabawi_1796942181067.jpg';
import paketHajiArafahImg from '../assets/images/paket_haji_arafah_1796942183074.jpg';
import heroHotelMakkahImg from '../assets/images/hero_hotel_makkah.jpg';
import heroHotelMadinahImg from '../assets/images/hero_hotel_madinah.jpg';
import heroArmadaTaxiImg from '../assets/images/hero_armada_taxi.jpg';
import { articlesData, ArticleItem } from './articles';

export interface SiteConfigData {
  brandName: string;
  tagline: string;
  logoUrl: string;
  cityLabel: string;
  heroTitle: string;
  heroSubtitle: string;
  heroImageUrl: string;
  pillar1Title: string;
  pillar1Desc: string;
  pillar2Title: string;
  pillar2Desc: string;
  pillar3Title: string;
  pillar3Desc: string;
  ownerName: string;
  ownerRole: string;
  ownerCity: string;
  aboutHeading: string;
  aboutQuote: string;
  aboutProfileImageUrl: string;
  aboutCtaHeading: string;
  aboutCtaDesc: string;
  paketHeading: string;
  paketDesc: string;
  galeriHeading: string;
  galeriDesc: string;
  panduanTitle: string;
  panduanDesc: string;
  fasilitasTitle: string;
  fasilitasDesc: string;
  hotelTaxiTitle: string;
  hotelTaxiContactName: string;
  hotelTaxiWhatsappNumber: string;
  hotelTaxiWhatsappDisplay: string;
  hotelTaxiServices: string;
  hotelTaxiNote: string;
  partnerProfileImageUrl: string;
  lokasiHeading: string;
  lokasiDesc: string;
  kontakHeading: string;
  kontakDesc: string;
  whatsappNumber: string;
  whatsappDisplay: string;
  whatsappDefaultMessage: string;
  email: string;
  addressName: string;
  addressDetail: string;
  mapsShareUrl: string;
  serviceAreaText: string;
  disclaimerText: string;
}

export type ServiceKind = 'program' | 'layanan' | 'panduan';

export interface CmsServiceItem {
  id: string;
  kind: ServiceKind;
  category: string;
  title: string;
  summary: string;
  priceLabel?: string;
  durationLabel?: string;
  imageUrl?: string;
  imageAlt?: string;
  points: string[];
  order: number;
}

export type CmsMediaSection =
  | 'galeri_baitullah'
  | 'hotel'
  | 'transportasi'
  | 'hotel_taxi_slider'
  | 'hero_slider';

export interface CmsMediaItem {
  id: string;
  section: CmsMediaSection;
  title: string;
  description?: string;
  locationOrLabel?: string;
  imageUrl: string;
  alt: string;
  storagePath?: string;
  order: number;
}

export const DEFAULT_SITE_CONFIG: SiteConfigData = {
  brandName: 'FARIDA TOUR & TRAVEL',
  tagline: 'Menemani Perjalanan Ibadah Anda dengan Amanah dan Penuh Makna.',
  logoUrl: '',
  cityLabel: 'Salatiga',
  heroTitle: 'Mau Umroh atau Haji tapi Bingung Mulai dari Mana?',
  heroSubtitle:
    'Ngobrol dulu saja, gratis. Saya Hj. IDA R, warga Salatiga. Saya bantu jelaskan informasi Umroh dan Haji dengan bahasa yang gampang dipahami.',
  heroImageUrl: kabahImg,
  pillar1Title: 'Konsultasi Hangat',
  pillar1Desc: 'Diskusi santai dan terbuka tanpa rasa sungkan ataupun tekanan.',
  pillar2Title: 'Hadir di Salatiga',
  pillar2Desc: 'Mudah dijangkau oleh jamaah dari Salatiga, Ambarawa, dan sekitarnya.',
  pillar3Title: 'Panduan Edukatif',
  pillar3Desc: 'Fokus pada kesiapan fisik, kelengkapan berkas, serta bekal manasik.',
  ownerName: 'Hj. IDA R',
  ownerRole: 'Pendamping & Teman Informasi',
  ownerCity: 'Warga Kota Salatiga, Jawa Tengah',
  aboutHeading: 'Kenalan dengan Hj. IDA R',
  aboutQuote:
    'Saya Hj. IDA R, warga Salatiga. Saya hadir sebagai teman informasi Umroh dan Haji untuk membantu masyarakat memahami biaya, persyaratan, cara memilih travel resmi, dan perencanaan tabungan keberangkatan.',
  aboutProfileImageUrl: '',
  aboutCtaHeading: 'Tidak Perlu Bingung Memulai.',
  aboutCtaDesc:
    'Silakan bertanya terlebih dahulu. Konsultasi informasi gratis dan tanpa kewajiban mendaftar.',
  paketHeading: 'Informasi Paket, Biaya & Persiapan Umroh & Haji',
  paketDesc:
    'Farida Tour Travel hadir sebagai teman diskusi netral di Salatiga. Kami membantu Anda memahami pilihan program, rincian biaya wajar, durasi perjalanan, serta legalitas biro berizin Kemenag RI.',
  galeriHeading: 'Galeri Baitullah & Artikel Pilihan',
  galeriDesc:
    'Potret ketenangan suasana ibadah jamaah di Masjidil Haram, Masjid Nabawi, dan Padang Arafah sebagai penguat niat suci menuju Tanah Suci.',
  panduanTitle: 'Panduan Edukasi Umroh & Haji',
  panduanDesc:
    'Poin-poin penting sebelum mengambil keputusan dan menyerahkan berkas ke biro travel resmi.',
  fasilitasTitle: 'Hotel & Transportasi',
  fasilitasDesc:
    'Galeri dokumentasi foto asli akomodasi hotel dan transportasi travel dari dokumentasi klien.',
  hotelTaxiTitle: 'BOOKING HOTEL & TAXI MAKKAH – MADINAH',
  hotelTaxiContactName: 'H. Ashraf B',
  hotelTaxiWhatsappNumber: '966567744379',
  hotelTaxiWhatsappDisplay: '+966 56 774 4379',
  hotelTaxiServices:
    'Booking hotel di Makkah.\nBooking hotel di Madinah.\nTaxi dan transportasi Makkah–Madinah.\nAntar-jemput bandara.\nTransportasi ziarah.',
  hotelTaxiNote:
    'Silakan hubungi H. Ashraf B untuk informasi dan pemesanan hotel maupun transportasi di Tanah Suci.',
  partnerProfileImageUrl: '',
  lokasiHeading: 'Lokasi & Suasana Konsultasi',
  lokasiDesc:
    'Bagi Anda yang berdomisili di Kota Salatiga dan sekitarnya, konsultasi tatap muka memberikan ketenangan lebih. Anda dapat berbincang santai bersama Hj. IDA R sembari mencermati persiapan ibadah secara teliti.',
  kontakHeading: 'Kontak & Formulir Konsultasi',
  kontakDesc:
    'Silakan hubungi Hj. IDA R melalui WhatsApp, email, atau lengkapi formulir di bawah ini. Kami siap mendengarkan rencana ibadah Anda dengan penuh keterbukaan.',
  whatsappNumber: '6285861275083',
  whatsappDisplay: '085861275083',
  whatsappDefaultMessage:
    "Assalamu'alaikum Hj. IDA R, saya ingin bertanya mengenai informasi Umroh dan Haji.",
  email: 'fareda54254@gmail.com',
  addressName: 'Rumah Makan Cikal Gading, Tuntang, Salatiga',
  addressDetail:
    'Jl. Fatmawati, Cikal, Kec. Tuntang, Kabupaten Semarang, Jawa Tengah (Area Salatiga & Tuntang)',
  mapsShareUrl: 'https://maps.app.goo.gl/nazyEZWroi8XHwcQ9',
  serviceAreaText: 'Salatiga, Ambarawa, Boyolali, Ungaran, & sekitarnya',
  disclaimerText:
    'Website ini merupakan media informasi pribadi, bukan biro perjalanan resmi dan tidak menerima pembayaran pendaftaran. Pendaftaran resmi hanya melalui travel berizin Kementerian Agama.',
};

export const DEFAULT_SERVICES: CmsServiceItem[] = [
  {
    id: 'paket-umroh-reguler',
    kind: 'program',
    category: 'Program Informasi Umroh',
    title: 'Umroh Reguler & Keluarga',
    summary:
      'Pendampingan informasi pilihan program Umroh reguler dan keluarga melalui travel berizin resmi Kemenag RI.',
    priceLabel: 'Rincian Resmi Travel Berizin (Tanya via WA)',
    durationLabel: 'Sesuai Jadwal Keberangkatan Resmi',
    imageUrl: kabahImg,
    imageAlt: 'Masjidil Haram Makkah untuk Program Informasi Umroh Reguler',
    points: [
      'Penjelasan komponen biaya riil & hotel Makkah–Madinah',
      'Pengecekan legalitas PPIU & jadwal maskapai resmi',
      'Panduan persiapan paspor, vaksin, serta manasik',
    ],
    order: 1,
  },
  {
    id: 'paket-umroh-plus',
    kind: 'program',
    category: 'Program Informasi Umroh Plus',
    title: 'Umroh Plus & Ramah Lansia',
    summary:
      'Konsultasi persiapan ibadah bagi pasangan maupun orang tua lanjut usia yang mengutamakan kenyamanan dan akses dekat masjid.',
    priceLabel: 'Transparan Sesuai Fasilitas Resmi (Tanya via WA)',
    durationLabel: 'Fleksibel Mengikuti Pilihan Program',
    imageUrl: galeriPayungNabawiImg,
    imageAlt: 'Pelataran Masjid Nabawi Madinah untuk Informasi Umroh Plus dan Lansia',
    points: [
      'Rekomendasi akomodasi dekat pelataran & kursi roda',
      'Pertimbangan rute penerbangan nyaman bagi lansia',
      'Perencanaan waktu berangkat yang tidak terlalu padat',
    ],
    order: 2,
  },
  {
    id: 'paket-haji-khusus',
    kind: 'program',
    category: 'Program Informasi Haji',
    title: 'Haji Khusus & Haji Furoda',
    summary:
      'Edukasi objektif mengenai jalur Haji Reguler, Haji Khusus (PIHK), serta verifikasi visa Mujamalah/Furoda agar aman dan sah.',
    priceLabel: 'Informasi Estimasi Biaya Resmi (Tanya via WA)',
    durationLabel: 'Mengikuti Kuota Kemenag & Visa Resmi',
    imageUrl: paketHajiArafahImg,
    imageAlt: 'Kawasan Padang Arafah untuk Program Informasi Haji Khusus dan Furoda',
    points: [
      'Perbedaan porsi Kemenag RI, PIHK, & Visa Mujamalah',
      'Verifikasi keabsahan izin PIHK sebelum penyetoran',
      'Persiapan fisik & tabungan haji sejak dini',
    ],
    order: 3,
  },
  {
    id: 'biaya-syarat',
    kind: 'layanan',
    category: 'Transparansi Komponen Ibadah',
    title: 'Info Biaya & Syarat Umroh/Haji',
    summary:
      'Bimbingan memahami komponen biaya sebenarnya (tiket pesawat, visa, hotel, konsumsi, transportasi lokal) dan berkas persyaratan resmi tanpa mark-up atau angka fiktif.',
    points: [
      'Rincian komponen wajib vs pengeluaran pribadi',
      'Penjelasan syarat paspor dan administrasi keluarga',
      'Verifikasi biaya wajar standar Kementerian Agama',
    ],
    order: 4,
  },
  {
    id: 'cek-travel',
    kind: 'layanan',
    category: 'Keamanan Legalitas PPIU & PIHK',
    title: 'Cara Memeriksa Travel Resmi',
    summary:
      'Edukasi langkah mandiri mengecek izin Penyelenggara Perjalanan Ibadah Umroh (PPIU) dan Haji Khusus (PIHK) resmi melalui kanal SISKOPATUH Kemenag RI.',
    points: [
      'Panduan cek nomor SK izin travel di Kemenag',
      'Menerapkan prinsip 5 Pasti Umroh Kemenag RI',
      'Ciri-ciri penawaran mencurigakan / skema ponzi',
    ],
    order: 5,
  },
  {
    id: 'tabungan',
    kind: 'layanan',
    category: 'Langkah Nyata Menuju Baitullah',
    title: 'Perencanaan Tabungan Umroh/Haji',
    summary:
      'Konsultasi menyusun alokasi tabungan syariah secara terencana dan aman tanpa terbebani, cocok untuk rencana ibadah pribadi maupun membiayai orang tua tercinta.',
    points: [
      'Simulasi hitungan target waktu keberangkatan',
      'Rekomendasi menabung di rekening bank syariah terpercaya',
      'Menghindari skema dana talangan berisiko tinggi',
    ],
    order: 6,
  },
  {
    id: 'panduan-1',
    kind: 'panduan',
    category: 'Kesiapan Niat, Fisik & Pembekalan Manasik',
    title: 'Persiapan Sebelum Umroh',
    summary: 'Langkah esensial agar ibadah berjalan lancar dan khusyuk sejak dari tanah air.',
    points: [
      'Menata Niat yang Lurus: Niatkan semata-mata mengharap ridha Allah ﷻ, bukan demi prestise sosial atau gelar.',
      "Latihan Kebugaran Fisik: Mulai berjalan kaki 2-3 km setiap pagi minimal sebulan sebelum jadwal, karena thawaf dan sa'i membutuhkan stamina prima.",
      'Mengikuti Manasik: Pahami rukun (ihram, thawaf, sa\'i, tahallul, tertib) dan wajib umroh serta doa-doa yang dianjurkan.',
      'Pemeriksaan Kesehatan: Konsultasi dokter bagi yang memiliki komorbid dan siapkan obat rutin secukupnya dalam tas jinjing.',
    ],
    order: 7,
  },
  {
    id: 'panduan-2',
    kind: 'panduan',
    category: 'Kelengkapan Paspor, Identitas & Sertifikat Resmi',
    title: 'Dokumen yang Perlu Disiapkan',
    summary: 'Daftar berkas primer yang wajib dipersiapkan sebelum pendaftaran resmi.',
    points: [
      'Paspor Republik Indonesia: Masa berlaku minimal 7 bulan sebelum keberangkatan dengan susunan nama minimal 2 suku kata.',
      'KTP Elektronik & Kartu Keluarga: Salinan identitas yang valid dan sinkron dengan database kependudukan Dukcapil.',
      'Buku Nikah / Akta Lahir: Wajib bagi pasangan suami istri atau anak yang mendampingi mahramnya.',
      'Sertifikat Vaksinasi: Vaksin meningitis dan vaksinasi kesehatan lain sesuai regulasi otoritas Saudi Arabia yang berlaku.',
    ],
    order: 8,
  },
  {
    id: 'panduan-3',
    kind: 'panduan',
    category: 'Standar 5 Pasti Kementerian Agama RI',
    title: 'Cara Memilih Travel Berizin',
    summary: 'Tolak ukur utama memastikan biro perjalanan amanah dan terdaftar resmi.',
    points: [
      '1. Pasti Travelnya: Berizin resmi PPIU (Penyelenggara Perjalanan Ibadah Umroh) dari Kemenag RI.',
      '2. Pasti Jadwalnya: Memiliki kejelasan tanggal keberangkatan, rute, dan maskapai penerbangan.',
      '3. Pasti Terbangnya: Tiket pesawat pulang-pergi (PP) sudah terbit (confirmed ticket), bukan sekadar booking sementara.',
      '4. Pasti Hotelnya: Nama dan lokasi hotel di Makkah dan Madinah sudah dipastikan serta jaraknya jelas.',
      '5. Pasti Visanya: Memperoleh visa umroh/haji resmi dari Kedutaan/Otoritas Kerajaan Arab Saudi sebelum berangkat.',
    ],
    order: 9,
  },
  {
    id: 'panduan-4',
    kind: 'panduan',
    category: 'Kewaspadaan Finansial & Akad Perjanjian Transparan',
    title: 'Hal yang Perlu Diperhatikan Sebelum Membayar Biaya Perjalanan',
    summary: 'Prinsip pencegahan kerugian dan penipuan sebelum mentransfer dana apa pun.',
    points: [
      'Rekening Resmi Perusahaan: Jangan pernah mentransfer uang ke rekening perorangan atau rekening pribadi agen/sales.',
      'Kwitansi & Akad Tertulis: Minta bukti tanda terima bermeterai dan surat perjanjian layanan yang memuat hak serta kewajiban kedua belah pihak.',
      'Cermati Rincian Fasilitas: Pastikan rincian harga sudah mencakup atau belum mencakup perlengkapan, handling bandara, visa, dan asuransi.',
      'Waspadai Harga Terlalu Murah: Hindari travel yang menawarkan harga jauh di bawah batas bawah wajar standar pemerintah (biasanya mengarah pada skema ponzi atau penundaan berangkat).',
    ],
    order: 10,
  },
];

export const DEFAULT_BAITULLAH_MEDIA: CmsMediaItem[] = [
  {
    id: 'thawaf-kabah',
    section: 'galeri_baitullah',
    locationOrLabel: 'Makkah Al-Mukarramah',
    title: "Kekhusyukan Thawaf Jamaah di Pelataran Ka'bah",
    imageUrl: galeriThawafImg,
    alt: "Suasana jamaah melaksanakan thawaf di pelataran Masjidil Haram menghadap Ka'bah",
    order: 1,
  },
  {
    id: 'payung-nabawi',
    section: 'galeri_baitullah',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Keteduhan Payung Pelataran Masjid Nabawi',
    imageUrl: galeriPayungNabawiImg,
    alt: 'Pelataran Payung Masjid Nabawi Madinah Al-Munawwarah',
    order: 2,
  },
  {
    id: 'masjidil-haram',
    section: 'galeri_baitullah',
    locationOrLabel: 'Masjidil Haram',
    title: "Ka'bah Al-Musyarrafah Pusat Rindu Jamaah",
    imageUrl: kabahImg,
    alt: "Keagungan Ka'bah Al-Musyarrafah di Masjidil Haram Makkah",
    order: 3,
  },
  {
    id: 'kubah-hijau',
    section: 'galeri_baitullah',
    locationOrLabel: 'Raudhah & Nabawi',
    title: 'Kubah Hijau Masjid Nabawi Madinah',
    imageUrl: nabawiImg,
    alt: 'Kubah Hijau dan kemegahan Masjid Nabawi di Madinah',
    order: 4,
  },
  {
    id: 'padang-arafah',
    section: 'galeri_baitullah',
    locationOrLabel: 'Armuzna · Arafah',
    title: 'Suasana Padang Arafah Musim Haji',
    imageUrl: paketHajiArafahImg,
    alt: 'Tenda-tenda putih jamaah haji di kawasan Padang Arafah',
    order: 5,
  },
];

export const DEFAULT_HERO_SLIDER_MEDIA: CmsMediaItem[] = [
  {
    id: 'hero-hotel-makkah',
    section: 'hero_slider',
    locationOrLabel: 'Makkah Al-Mukarramah',
    title: 'Hotel Mewah Makkah · View Masjidil Haram',
    description:
      "Akomodasi nyaman dekat pelataran Masjidil Haram dengan panorama Ka'bah yang menenangkan.",
    imageUrl: heroHotelMakkahImg,
    alt: 'Hotel mewah Makkah dengan pemandangan Masjidil Haram',
    order: 1,
  },
  {
    id: 'hero-hotel-madinah',
    section: 'hero_slider',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Hotel Madinah · Dekat Masjid Nabawi',
    description:
      'Pilihan hotel strategis selangkah menuju pelataran Masjid Nabawi dan Kubah Hijau.',
    imageUrl: heroHotelMadinahImg,
    alt: 'Hotel Madinah dekat Masjid Nabawi',
    order: 2,
  },
  {
    id: 'hero-armada-taxi',
    section: 'hero_slider',
    locationOrLabel: 'Transportasi Tanah Suci',
    title: 'Armada Taxi Premium Jamaah Umroh',
    description:
      'Armada nyaman untuk antar-jemput bandara, rute Makkah–Madinah, serta ziarah Tanah Suci.',
    imageUrl: heroArmadaTaxiImg,
    alt: 'Armada taxi premium untuk jamaah umroh',
    order: 3,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = articlesData;
