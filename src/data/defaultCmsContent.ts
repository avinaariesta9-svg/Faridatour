import kabahImg from '../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import nabawiImg from '../assets/images/masjid_nabawi_medina_1794477014619.jpg';
import galeriThawafImg from '../assets/images/galeri_thawaf_kabah_1796942181672.jpg';
import galeriPayungNabawiImg from '../assets/images/galeri_payung_nabawi_1796942181067.jpg';
import paketHajiArafahImg from '../assets/images/paket_haji_arafah_1796942183074.jpg';
import heroHotelMakkahImg from '../assets/images/hero_hotel_makkah.jpg';
import heroHotelMadinahImg from '../assets/images/hero_hotel_madinah.jpg';
import heroArmadaTaxiImg from '../assets/images/hero_armada_taxi.jpg';
import busUmrohImg from '../assets/images/bus_umroh_executive.jpg';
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
  heroTitle: 'MELAYANI PERJALANAN IBADAH ANDA',
  heroSubtitle: 'Umroh • Haji • Hotel • Transportasi Makkah & Madinah',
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
  hotelTaxiContactName: 'H ASHRAF B',
  hotelTaxiWhatsappNumber: '966567744379',
  hotelTaxiWhatsappDisplay: '+966 56 774 4379',
  hotelTaxiServices:
    'Booking hotel di Makkah.\nBooking hotel di Madinah.\nTaxi dan transportasi Makkah–Madinah.\nAntar-jemput bandara.\nTransportasi ziarah.',
  hotelTaxiNote: 'Mitra Booking Hotel & Taxi Makkah – Madinah',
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
    id: 'layanan-umrah-haji',
    kind: 'layanan',
    category: 'Ibadah Tanah Suci',
    title: 'Umrah & Haji',
    summary:
      'Bimbingan menyeluruh memahami program Umroh reguler, Umroh keluarga ramah lansia, hingga jalur Haji Khusus & Furoda berizin resmi Kemenag RI.',
    imageUrl: kabahImg,
    imageAlt: "Masjidil Haram Ka'bah untuk layanan informasi Umrah dan Haji",
    points: [
      'Transparansi komponen biaya riil & verifikasi izin PPIU/PIHK',
      'Konsultasi persiapan berkas paspor, vaksinasi, dan manasik',
      'Perencanaan tabungan syariah secara bertahap & aman',
    ],
    order: 4,
  },
  {
    id: 'layanan-hotel-makkah-madinah',
    kind: 'layanan',
    category: 'Akomodasi Tanah Suci',
    title: 'Hotel Makkah & Madinah',
    summary:
      'Layanan informasi dan pemesanan hotel nyaman dekat Masjidil Haram serta Masjid Nabawi bersama mitra resmi di Tanah Suci.',
    imageUrl: heroHotelMakkahImg,
    imageAlt: 'Hotel mewah Makkah dan Madinah dekat pelataran Masjid',
    points: [
      'Pilihan hotel strategis di kawasan Makkah & Madinah',
      'Rekomendasi akomodasi ramah lansia dekat pelataran masjid',
      'Koordinasi reservasi langsung bersama H. Ashraf B',
    ],
    order: 5,
  },
  {
    id: 'layanan-taxi-transportasi',
    kind: 'layanan',
    category: 'Armada & Mobilitas',
    title: 'Taxi & Transportasi',
    summary:
      'Penyediaan armada taxi dan kendaraan nyaman untuk antar-jemput bandara, rute Makkah–Madinah, serta ziarah kota suci.',
    imageUrl: heroArmadaTaxiImg,
    imageAlt: 'Armada taxi dan transportasi premium jamaah umroh di Arab Saudi',
    points: [
      'Antar-jemput bandara Jeddah & Madinah tepat waktu',
      'Transportasi privat Makkah–Madinah & ziarah bersejarah',
      'Pemesanan praktis via WhatsApp mitra layanan resmi',
    ],
    order: 6,
  },
  {
    id: 'layanan-jamaah',
    kind: 'layanan',
    category: 'Pendampingan & Edukasi',
    title: 'Layanan Jamaah',
    summary:
      'Konsultasi hangat dan tatap muka bersama Hj. IDA R di Salatiga untuk membantu kesiapan fisik, dokumen, hingga etika keberangkatan jamaah.',
    imageUrl: galeriThawafImg,
    imageAlt: 'Pendampingan dan layanan informasi jamaah di pelataran Masjidil Haram',
    points: [
      'Konsultasi gratis tatap muka di Salatiga atau via WhatsApp',
      'Edukasi 5 Pasti Umroh Kemenag & pemeriksaan akta perjanjian',
      'Pendampingan informasi keluarga & calon jamaah lansia',
    ],
    order: 7,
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
    id: 'galeri-hotel-makkah',
    section: 'galeri_baitullah',
    locationOrLabel: 'Hotel Makkah & Madinah',
    title: 'Hotel Pilihan Dekat Masjidil Haram',
    imageUrl: heroHotelMakkahImg,
    alt: 'Hotel bintang pilihan di Makkah dan Madinah dekat pelataran masjid',
    order: 1,
  },
  {
    id: 'galeri-masjidil-haram',
    section: 'galeri_baitullah',
    locationOrLabel: 'Makkah Al-Mukarramah',
    title: "Masjidil Haram & Ka'bah Al-Musyarrafah",
    imageUrl: kabahImg,
    alt: "Keagungan Ka'bah Al-Musyarrafah di Masjidil Haram Makkah",
    order: 2,
  },
  {
    id: 'galeri-masjid-nabawi',
    section: 'galeri_baitullah',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Masjid Nabawi & Kubah Hijau',
    imageUrl: nabawiImg,
    alt: 'Kubah Hijau dan kemegahan Masjid Nabawi di Madinah',
    order: 3,
  },
  {
    id: 'galeri-bus-eksekutif',
    section: 'galeri_baitullah',
    locationOrLabel: 'Transportasi Rombongan',
    title: 'Armada Bus Eksekutif Jamaah',
    imageUrl: busUmrohImg,
    alt: 'Bus eksekutif pariwisata modern untuk perjalanan jamaah umroh',
    order: 4,
  },
  {
    id: 'galeri-armada-taxi',
    section: 'galeri_baitullah',
    locationOrLabel: 'Armada Privat Tanah Suci',
    title: 'Layanan Taxi Makkah & Madinah',
    imageUrl: heroArmadaTaxiImg,
    alt: 'Armada taxi premium untuk jamaah umroh Makkah dan Madinah',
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

export const DEFAULT_HOTEL_CAROUSEL: CmsMediaItem[] = [
  {
    id: 'hotel-jumeirah-jabal-omar',
    section: 'hotel',
    locationOrLabel: 'Makkah · Jabal Omar',
    title: 'Jumeirah Jabal Omar Makkah',
    description:
      'Akomodasi bintang lima eksklusif di kawasan Jabal Omar dengan akses langsung menuju Masjidil Haram.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0100_d1efc6e2.jpg',
    alt: 'Hotel Jumeirah Jabal Omar Makkah dekat Masjidil Haram',
    order: 1,
  },
  {
    id: 'hotel-hilton-convention-makkah',
    section: 'hotel',
    locationOrLabel: 'Makkah · Jabal Omar',
    title: 'Hilton Convention Jabal Omar Makkah',
    description:
      'Hotel bintang lima nyaman di kawasan Jabal Omar, strategis dan ramah bagi keluarga maupun jamaah lansia.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0101_6577ecc2.jpg',
    alt: 'Hotel Hilton Convention Jabal Omar Makkah',
    order: 2,
  },
  {
    id: 'hotel-rotana-jabal-omar',
    section: 'hotel',
    locationOrLabel: 'Makkah · Jabal Omar',
    title: 'Rotana Jabal Omar Makkah',
    description:
      'Suite modern dan ruang istirahat luas dengan pemandangan kawasan Masjidil Haram.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0098_2312d606.jpg',
    alt: 'Hotel Rotana Jabal Omar Makkah',
    order: 3,
  },
  {
    id: 'hotel-hilton-al-madinah',
    section: 'hotel',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Hilton Al Madinah',
    description:
      'Hotel pilihan tepat di pelataran Masjid Nabawi dengan akses cepat bagi jamaah ibadah harian.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0099_7bc30dd5.jpg',
    alt: 'Hotel Hilton Al Madinah dekat Masjid Nabawi',
    order: 4,
  },
  {
    id: 'hotel-novotel-madinah',
    section: 'hotel',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Novotel Madinah',
    description:
      'Lokasi strategis di Madinah dengan pilihan kamar nyaman dan pelayanan berstandar internasional.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0109_2728eed5.jpg',
    alt: 'Hotel Novotel Madinah dan fasilitas kamar',
    order: 5,
  },
  {
    id: 'hotel-millennium-aqeeq-haram',
    section: 'hotel',
    locationOrLabel: 'Madinah · Area Haram',
    title: 'Grand Millennium Al Haram & Al Aqeeq',
    description:
      'Pilihan akomodasi premium di Madinah untuk jamaah umroh maupun rombongan keluarga.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0107_c8c3f35b.jpg',
    alt: 'Grand Millennium Al Haram Hotel dan Millennium Al Aqeeq Hotel Madinah',
    order: 6,
  },
  {
    id: 'hotel-hilton-madeen',
    section: 'hotel',
    locationOrLabel: 'Madinah Al-Munawwarah',
    title: 'Hilton Madeen Hotel',
    description:
      'Penginapan nyaman berdekatan dengan kawasan pelataran Masjid Nabawi.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0105_42b321e3.jpg',
    alt: 'Hilton Madeen Hotel Madinah',
    order: 7,
  },
  {
    id: 'hotel-worth-tharawat',
    section: 'hotel',
    locationOrLabel: 'Tanah Suci · Lobi Hotel',
    title: 'Worth Tharawat Hotel',
    description:
      'Area lobi hotel yang luas, bersih, dan nyaman untuk penerimaan jamaah.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0104_fd7c6d40.jpg',
    alt: 'Lobi Worth Tharawat Hotel Tanah Suci',
    order: 8,
  },
  {
    id: 'hotel-kamar-quad-jamaah',
    section: 'hotel',
    locationOrLabel: 'Akomodasi Kamar Jamaah',
    title: 'Kamar Quad Nyaman & Bersih',
    description:
      'Kamar 4 tempat tidur tertata rapi untuk kenyamanan istirahat jamaah selama beribadah.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0102_2a64a88b.jpg',
    alt: 'Kamar Quad hotel jamaah umroh dengan 4 tempat tidur',
    order: 9,
  },
];

export const DEFAULT_TAXI_CAROUSEL: CmsMediaItem[] = [
  {
    id: 'taxi-layanan-privat-2026',
    section: 'transportasi',
    locationOrLabel: 'Makkah · Madinah · Bandara',
    title: 'Layanan Transportasi Privat Staria & Hiace 2026',
    description:
      'Antar-jemput Bandara Jeddah & Madinah, transfer Makkah–Madinah, serta ziarah dengan armada modern.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0110_61daf851.jpg',
    alt: 'Layanan transportasi privat Staria dan Toyota Hiace Makkah Madinah',
    order: 1,
  },
  {
    id: 'taxi-hiace-depan',
    section: 'transportasi',
    locationOrLabel: 'Armada Toyota Hiace',
    title: 'Toyota Hiace Eksekutif Jamaah (Tampak Depan)',
    description:
      'Unit Toyota Hiace bersih dan terawat siap melayani perjalanan keluarga maupun rombongan kecil.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0119_9544b827.jpg',
    alt: 'Armada Toyota Hiace tampak depan untuk transportasi jamaah',
    order: 2,
  },
  {
    id: 'taxi-hiace-samping-serong',
    section: 'transportasi',
    locationOrLabel: 'Armada Toyota Hiace',
    title: 'Armada Hiace Kabin Luas & AC Sejuk',
    description:
      'Kabin lapang dengan kapasitas hingga 10 penumpang dan ruang bagasi nyaman.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0118_9348f2fa.jpg',
    alt: 'Armada Toyota Hiace putih tampak samping kanan depan',
    order: 3,
  },
  {
    id: 'taxi-hiace-rute-madinah',
    section: 'transportasi',
    locationOrLabel: 'Rute Makkah – Madinah',
    title: 'Perjalanan Nyaman Antar Kota Suci',
    description:
      'Pengemudi berpengalaman siap mengantar tepat waktu dari hotel ke hotel.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0120_a0aee9ab.jpg',
    alt: 'Toyota Hiace dalam perjalanan antar kota suci Arab Saudi',
    order: 4,
  },
  {
    id: 'taxi-hiace-ziarah',
    section: 'transportasi',
    locationOrLabel: 'Ziarah & City Tour',
    title: 'Layanan Ziarah Masjid Bersejarah',
    description:
      'Tersedia untuk paket ziarah Makkah, Madinah, serta pengantaran miqat.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0114_673ab538.jpg',
    alt: 'Armada Hiace siap melayani ziarah kota suci',
    order: 5,
  },
  {
    id: 'taxi-hiace-samping-kiri',
    section: 'transportasi',
    locationOrLabel: 'Armada Siap Jalan',
    title: 'Toyota Hiace Putih Kondisi Prima',
    description:
      'Pemeriksaan rutin memastikan keamanan dan kenyamanan selama perjalanan ibadah.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0116_ac9a1b1d.jpg',
    alt: 'Armada Toyota Hiace tampak samping kiri',
    order: 6,
  },
  {
    id: 'taxi-hiace-bandara',
    section: 'transportasi',
    locationOrLabel: 'Antar-Jemput Bandara',
    title: 'Penjemputan Bandara Jeddah & Madinah',
    description:
      'Layanan penjemputan langsung di terminal kedatangan menuju lobi hotel.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0115_f06c42c7.jpg',
    alt: 'Armada Hiace penjemputan bandara jamaah umroh',
    order: 7,
  },
  {
    id: 'taxi-hiace-eksterior',
    section: 'transportasi',
    locationOrLabel: 'Transportasi Privat',
    title: 'Armada Resmi Rombongan Keluarga',
    description:
      'Nyaman untuk perjalanan jamaah keluarga, lansia, maupun rombongan.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0117_6f466c1c.jpg',
    alt: 'Armada Toyota Hiace transportasi privat jamaah',
    order: 8,
  },
  {
    id: 'taxi-hiace-kawasan-bukit',
    section: 'transportasi',
    locationOrLabel: 'Makkah & Madinah',
    title: 'Kenyamanan Perjalanan Sepanjang Rute',
    description:
      'Koordinasi penjadwalan langsung melalui H. Ashraf B via WhatsApp.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0123_24f2494e.jpg',
    alt: 'Toyota Hiace di rute perjalanan Tanah Suci',
    order: 9,
  },
  {
    id: 'taxi-hiace-masjid',
    section: 'transportasi',
    locationOrLabel: 'Layanan Ziarah',
    title: 'Akses Mudah Menuju Lokasi Ziarah',
    description:
      'Pengantaran fleksibel mengikuti jadwal dan kebutuhan ibadah jamaah.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0121_aff1f711.jpg',
    alt: 'Toyota Hiace dekat kawasan masjid dan kurma',
    order: 10,
  },
  {
    id: 'taxi-hiace-armada-siaga',
    section: 'transportasi',
    locationOrLabel: 'Siap 24 Jam',
    title: 'Armada Siaga Antar-Jemput Jamaah',
    description:
      'Siap melayani pemesanan mendadak maupun terjadwal selama di Tanah Suci.',
    imageUrl: '/assets/aistudio/IMG-20261204-WA0122_161e6c5e.jpg',
    alt: 'Toyota Hiace siaga melayani jamaah umroh',
    order: 11,
  },
];

export const DEFAULT_ARTICLES: ArticleItem[] = articlesData;
