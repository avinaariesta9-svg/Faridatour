import kabahImg from '../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import nabawiImg from '../assets/images/masjid_nabawi_medina_1794477014619.jpg';
import galeriThawafImg from '../assets/images/galeri_thawaf_kabah_1796942181672.jpg';
import galeriPayungNabawiImg from '../assets/images/galeri_payung_nabawi_1796942181067.jpg';
import paketHajiArafahImg from '../assets/images/paket_haji_arafah_1796942183074.jpg';

export interface ArticleItem {
  id: string;
  title: string;
  category: 'Tips Umroh' | 'Informasi Haji' | 'Persiapan Keberangkatan' | 'Edukasi Keuangan';
  readTime: string;
  image: string;
  imageAlt: string;
  featured: boolean;
  snippet: string;
  needsVerification: boolean;
  verificationNote?: string;
  keyPoints: string[];
  content: string;
}

export const articlesData: ArticleItem[] = [
  {
    id: 'tips-raudhah',
    title: 'Adab dan Tips Khidmat Berziarah ke Raudhah Masjid Nabawi',
    category: 'Tips Umroh',
    readTime: '4 min baca',
    image: nabawiImg,
    imageAlt: 'Kubah Hijau Masjid Nabawi di Madinah Al-Munawwarah',
    featured: true,
    snippet: 'Raudhah adalah taman surga (Riyadhul Jannah). Simak tata cara perizinan aplikasi resmi Nusuk dan adab berdoa khusyuk di Madinah.',
    needsVerification: true,
    verificationNote: 'Sistem tasreh dan jadwal masuk Raudhah diatur berkala oleh Kementerian Haji & Umrah Kerajaan Saudi Arabia via aplikasi Nusuk.',
    keyPoints: [
      'Wajib reservasi jadwal tasreh Raudhah melalui aplikasi resmi Nusuk sebelum waktu kedatangan.',
      'Waktu sangat terbatas: utamakan shalat sunnah, shalawat, istighfar, dan doa tulus tanpa sibuk berfoto.',
      'Jaga kesabaran, jangan saling berdesakan, dan hormati arahan petugas Asykar Madinah.'
    ],
    content: `Rasulullah ﷺ bersabda: "Antara rumahku dan mimbarku terdapat salah satu taman dari taman-taman surga." (HR. Bukhari & Muslim).

Ziarah ke Raudhah kini diatur sangat tertib melalui sistem giliran aplikasi resmi Nusuk:
1. Pastikan nomor paspor dan visa aktif Anda telah terdaftar di aplikasi Nusuk untuk mengambil jadwal antrean (tasreh).
2. Datanglah 30-45 menit sebelum jam tasreh yang tertera di pintu gerbang yang ditentukan.
3. Karpet Raudhah berwarna hijau, berbeda dengan area Masjid Nabawi lainnya yang berkarpet merah.
4. Di dalam Raudhah, hindari sibuk berselfie atau membuat video. Manfaatkan setiap detik untuk bershalawat kepada Nabi ﷺ dan memohon ampunan untuk diri sendiri, kedua orang tua, serta kaum muslimin.`
  },
  {
    id: 'haji-perbedaan',
    title: 'Mengenal Perbedaan Haji Reguler, Haji Khusus, dan Haji Furoda',
    category: 'Informasi Haji',
    readTime: '5 min baca',
    image: paketHajiArafahImg,
    imageAlt: 'Kawasan Padang Arafah saat musim Haji',
    featured: true,
    snippet: 'Wawasan objektif seputar kuota Kemenag RI, visa undangan Mujamalah Kerajaan Saudi, dan pentingnya memastikan keabsahan visa haji resmi.',
    needsVerification: true,
    verificationNote: 'Kuota haji, ketentuan visa Mujamalah/Furoda, serta masa tunggu resmi ditetapkan setiap musim oleh Kemenag RI dan Pemerintah Saudi Arabia.',
    keyPoints: [
      'Haji Reguler: Dikelola langsung Kemenag RI dengan masa tunggu resmi berjenjang antar kota/provinsi.',
      'Haji Khusus (PIHK): Kuota resmi Kemenag dengan fasilitas akomodasi lebih dekat dan masa tunggu lebih singkat.',
      'Haji Furoda / Mujamalah: Menggunakan visa haji resmi undangan Kerajaan Saudi di luar kuota Kemenag; harus diverifikasi legalitasnya agar tidak menggunakan visa ziarah ilegal.'
    ],
    content: `Menunaikan rukun Islam ke-5 memerlukan pemahaman jalur keberangkatan yang benar agar tidak terjebak penipuan visa non-haji:

1. Haji Reguler:
Pendaftaran dilakukan melalui Kankemenag kabupaten/kota setempat dengan setoran awal Bipih ke BPKH. Memiliki antrean resmi yang dapat dicegah kepastiannya melalui nomor porsi.

2. Haji Khusus (dulu Haji Plus):
Dikelola oleh Penyelenggara Ibadah Haji Khusus (PIHK) resmi yang berizin. Biaya lebih tinggi dengan fasilitas hotel bintang 5 serta tenda berpendingin khusus di Mina dan Arafah.

3. Haji Furoda (Visa Mujamalah):
Haji tanpa antrean kuota Kemenag yang bersumber dari undangan resmi Kerajaan Arab Saudi. Pastikan visa yang diterbitkan adalah visa resmi haji (Tasyrih Haji), bukan visa turis atau visa ziarah kerja yang dilarang untuk berhaji.`
  },
  {
    id: 'keuangan-transparan',
    title: 'Cermat Memeriksa Rincian Biaya: Waspadai Jebakan Biaya Tersembunyi',
    category: 'Edukasi Keuangan',
    readTime: '4 min baca',
    image: kabahImg,
    imageAlt: 'Masjidil Haram Makkah Al-Mukarramah',
    featured: true,
    snippet: 'Cara membaca brosur penawaran umroh secara kritis: tiket maskapai, jarak hotel, handling fee, dan komponen yang belum termasuk.',
    needsVerification: true,
    verificationNote: 'Komponen biaya paket wajib tercantum transparan dalam lembar perjanjian (MOU) travel berizin resmi.',
    keyPoints: [
      'Periksa apakah paket sudah termasuk tiket pesawat PP (direct atau transit berapa lama).',
      'Pastikan jarak hotel ke pelataran masjid: hotel bintang 3 berjarak 500m berbeda nilainya dengan hotel ring 1 depan pelataran.',
      'Tanyakan apakah biaya visa, asuransi, manasik, dan perlengkapan sudah tercakup atau masih ditagih terpisah.'
    ],
    content: `Sebelum menyetujui paket biro mana pun, mintalah rincian 'Include' dan 'Exclude' secara tertulis:
- Biaya yang umumnya sudah termasuk: Tiket pesawat PP, visa umroh, akomodasi hotel Makkah & Madinah, makan 3x sehari menu Indonesia, muthawwif/pembimbing, bus AC antar kota, asuransi perjalanan.
- Biaya yang seringkali ditagih terpisah: Pembuatan paspor di imigrasi lokal, vaksinasi meningitis, kelebihan bagasi maskapai, pengeluaran pribadi (laundry, telepon, kursi roda pribadi).
- Mintalah kepastian nama hotel dan maskapai, bukan hanya keterangan 'setaraf' tanpa nama yang jelas.`
  },
  {
    id: 'tips-lansia',
    title: 'Menjaga Kebugaran & Stamina Jamaah Lansia di Tanah Suci',
    category: 'Tips Umroh',
    readTime: '5 min baca',
    image: galeriThawafImg,
    imageAlt: 'Jamaah berjalan di pelataran Masjidil Haram menghadap Ka\'bah',
    featured: false,
    snippet: 'Langkah taktis bagi jamaah lanjut usia agar tetap prima selama thawaf, sa\'i, dan ziarah tanpa kelelahan berlebih.',
    needsVerification: false,
    keyPoints: [
      'Biasakan jalan santai 20-30 menit setiap pagi minimal sebulan sebelum berangkat.',
      'Manfaatkan fasilitas resmi skuter listrik atau kursi roda di lantai atas Masjidil Haram jika sendi/lutut bermasalah.',
      'Bawa obat-obatan pribadi rutin di tas kabin lengkap dengan anjuran dokter.'
    ],
    content: `Ibadah Umroh menuntut ketahanan fisik yang cukup besar, terutama rangkaian thawaf 7 putaran dan sa'i antara bukit Shafa dan Marwah sejauh kurleb 3,5 kilometer.

Bagi orang tua dan jamaah lansia:
1. Istirahat cukup sebelum ibadah utama: Jangan langsung memaksakan diri thawaf segera setelah tiba jika tubuh masih lelah akibat penerbangan panjang 9-10 jam.
2. Manfaatkan jalur skuter dan kursi roda resmi: Otoritas Masjidil Haram menyediakan jalur skuter elektrik mandiri di lantai mezzanine yang sangat aman dan nyaman bagi jamaah lansia.
3. Hidrasi air zamzam secara berkala: Pilihlah dispenser berlabel 'Not Cold' (ghairu mubarad) agar tenggorokan tidak mudah radang atau batuk di tengah udara gurun.`
  },
  {
    id: 'haji-puncak',
    title: 'Memahami Rangkaian Hari Puncak Ibadah Haji (Armuzna)',
    category: 'Informasi Haji',
    readTime: '4 min baca',
    image: paketHajiArafahImg,
    imageAlt: 'Hamparan tenda putih jamaah di Padang Arafah',
    featured: false,
    snippet: 'Tahapan wukuf di Padang Arafah, mabit di Muzdalifah, melontar jumrah di Mina, hingga thawaf ifadhah di Makkah.',
    needsVerification: false,
    keyPoints: [
      'Wukuf di Arafah pada 9 Dzulhijjah adalah inti dari ibadah haji (Al-Hajju Arafah).',
      'Mabit di Muzdalifah untuk mengumpulkan kerikil dan mabit di Mina selama hari Tasyriq.',
      'Pentingnya menjaga kesabaran tinggi di tengah pergerakan jutaan jamaah dari seluruh penjuru dunia.'
    ],
    content: `Puncak ibadah haji terpusat di kawasan Arafah, Muzdalifah, dan Mina (Armuzna):
- 8 Dzulhijjah (Hari Tarwiyah): Jamaah bersiap menuju Mina atau langsung ke Arafah sesuai arahan pembimbing.
- 9 Dzulhijjah (Wukuf di Arafah): Menghabiskan siang hingga maghrib dengan zikir, doa, dan muhasabah diri. Inilah waktu paling mustajab memohon ampunan.
- Malam 10 Dzulhijjah: Mabit di Muzdalifah untuk mengambil kerikil.
- 10 - 13 Dzulhijjah: Mabit di Mina, melontar Jumrah Aqabah, Ula, dan Wustha, serta thawaf ifadhah dan sa'i di Masjidil Haram.`
  },
  {
    id: 'persiapan-packing',
    title: 'Panduan Cermat Memilah Barang: Koper Bagasi vs Tas Kabin Pesawat',
    category: 'Persiapan Keberangkatan',
    readTime: '3 min baca',
    image: galeriPayungNabawiImg,
    imageAlt: 'Pelataran Masjid Nabawi dengan payung peneduh terbuka',
    featured: false,
    snippet: 'Daftar barang primer yang wajib selalu melekat di tas kabin dan apa saja yang cukup masuk bagasi besar koper hotel.',
    needsVerification: false,
    keyPoints: [
      'Tas kabin: Paspor, buku vaksin, 1 stel kain ihram/mukena cadangan, obat rutin, dan sandal masuk masjid.',
      'Koper bagasi: Pakaian harian bahan katun adem, perlengkapan mandi besar, gunting tahallul, colokan kaki tiga.',
      'Batasan cairan kabin pesawat: Maksimal 100 ml per wadah dalam kantong transparan.'
    ],
    content: `Kenyamanan perjalanan udara berjam-jam sangat bergantung pada penataan bawaan:

Tas Jinjing / Kabin (Dibawa ke tempat duduk):
- Dokumen penting: Paspor, tiket pesawat, bukti vaksinasi, dan kartu identitas jamaah.
- 1 Stel kain ihram (pria) atau busana ihram ganti (wanita): Sangat penting jika mengambil miqat di atas pesawat menjelang transit/mendarat di Jeddah.
- Sandal cadangan dan kantong kresek sandal agar mudah dibawa saat masuk ke dalam masjid.
- Powerbank kapasitas aman maskapai (di bawah 20.000 mAh).

Koper Bagasi (Masuk bagasi pesawat):
- Pakaian ihram utama dan baju harian secukupnya.
- Gunting kuku dan gunting kecil tahallul (wajib di bagasi, dilarang di kabin).
- Adaptor colokan listrik tipe G (kaki tiga) yang standar digunakan di hotel-hotel Arab Saudi.`
  },
  {
    id: 'persiapan-cuaca',
    title: 'Menghadapi Dinamika Iklim & Cuaca Kering di Makkah dan Madinah',
    category: 'Persiapan Keberangkatan',
    readTime: '3 min baca',
    image: galeriPayungNabawiImg,
    imageAlt: 'Suasana pelataran Masjid Nabawi pada pagi hari',
    featured: false,
    snippet: 'Udara gurun memiliki tingkat kelembaban yang sangat rendah. Ketahui perlindungan terbaik untuk kulit dan pernapasan.',
    needsVerification: false,
    keyPoints: [
      'Sediakan lip balm, petroleum jelly/pelembab, dan semprotan air wajah untuk mencegah mimisan dan bibir pecah-pecah.',
      'Gunakan kacamata hitam di siang hari untuk meredam pantulan terik pada marmer putih Masjidil Haram.',
      'Minum air zamzam secara teratur sedikit demi sedikit tanpa menunggu haus.'
    ],
    content: `Perbedaan mendasar antara iklim tropis Indonesia dan tanah suci adalah kelembaban udara:
- Udara Saudi sangat kering (low humidity), sehingga keringat cepat menguap dan tubuh tidak terasa basah meski kehilangan banyak cairan.
- Oleskan pelembab atau petroleum jelly di cuping hidung bagian dalam untuk mencegah pembuluh darah tipis hidung pecah (mimisan).
- Di musim dingin (Desember - Februari), suhu malam dan subuh di Madinah bisa turun hingga 12°C, siapkan jaket atau pakaian hangat.`
  },
  {
    id: 'keuangan-syariah',
    title: 'Merencanakan Tabungan Umroh/Haji Melalui Rekening Syariah Resmi',
    category: 'Edukasi Keuangan',
    readTime: '4 min baca',
    image: galeriThawafImg,
    imageAlt: 'Jamaah berjalan di Masjidil Haram Makkah',
    featured: false,
    snippet: 'Membangun disiplin menabung dengan autodebet bank syariah, menghindari skema berisiko tinggi, dan menjaga berkahnya niat.',
    needsVerification: true,
    verificationNote: 'Produk tabungan haji/umroh diatur oleh OJK, LPS, dan BPKH melalui Bank Syariah terdaftar.',
    keyPoints: [
      'Buka rekening khusus tabungan umroh/haji dengan akad Wadiah atau Mudharabah di bank syariah resmi.',
      'Aktifkan autodebet bulanan sesuai target perkiraan keberangkatan agar dana tidak terpakai kebutuhan konsumtif.',
      'Hindari skema talangan utang berbunga atau investasi tanpa kejelasan legalitas OJK.'
    ],
    content: `Keberangkatan ibadah yang tenang bermula dari sumber dana yang halal dan tertata dengan baik:
1. Rekening Khusus Terpisah: Jangan mencampur dana persiapan umroh dengan rekening belanja sehari-hari.
2. Gunakan Bank Syariah: Bank syariah memiliki rekening khusus tabungan haji/umroh yang terhubung langsung dengan sistem SISKOPATUH dan BPKH saat Anda siap membayar setoran awal porsi.
3. Hindari Skema Cepat Berangkat Tanpa Nalar: Jangan tergiur pihak yang menjanjikan berangkat dulu bayar belakangan dengan sistem denda berbunga atau skema multi level yang berisiko menelantarkan dana jamaah.`
  }
];
