import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Save,
  LogOut,
  FileText,
  PhoneCall,
  Compass,
  BookOpen,
  Image as ImageIcon,
  KeyRound,
  Plus,
  Trash2,
  Upload,
  CheckCircle2,
  AlertCircle,
  Edit3,
  ShieldCheck,
  Database,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import {
  SiteConfigData,
  CmsServiceItem,
  ServiceKind,
  CmsMediaItem,
  CmsMediaSection,
} from '../../data/defaultCmsContent';
import { ArticleItem } from '../../data/articles';

interface AdminDashboardPageProps {
  onBackHome: () => void;
  onOpenLoginModal: () => void;
}

type AdminTab = 'teks' | 'kontak' | 'layanan' | 'artikel' | 'galeri' | 'keamanan';

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({
  onBackHome,
  onOpenLoginModal,
}) => {
  const {
    siteConfig,
    services,
    articles,
    baitullahMedia,
    hotelMedia,
    transportasiMedia,
    hotelTaxiSliderMedia,
    heroSliderMedia,
    hasFirestoreServices,
    hasFirestoreArticles,
    hasFirestoreBaitullahMedia,
    hasFirestoreHeroSlider,
    authReady,
    currentUser,
    isAdmin,
    isBootstrappedAdmin,
    logoutAdmin,
    changeAdminPassword,
    saveSiteConfig,
    saveServiceItem,
    deleteServiceItem,
    saveArticleItem,
    deleteArticleItem,
    saveMediaItem,
    swapMediaOrder,
    deleteMediaItem,
    uploadImageToStorage,
    seedDefaultServicesToCms,
    seedDefaultArticlesToCms,
    seedDefaultGalleryToCms,
    grantAdminByUid,
  } = useCms();

  const [activeTab, setActiveTab] = useState<AdminTab>('galeri');
  const [configDraft, setConfigDraft] = useState<SiteConfigData>(siteConfig);
  const [statusBanner, setStatusBanner] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [busy, setBusy] = useState(false);

  // Service Editor state
  const [editingService, setEditingService] = useState<CmsServiceItem | null>(null);
  const [servicePointsText, setServicePointsText] = useState('');

  // Article Editor state
  const [editingArticle, setEditingArticle] = useState<ArticleItem | null>(null);
  const [articleOrder, setArticleOrder] = useState(1);
  const [articleKeyPointsText, setArticleKeyPointsText] = useState('');

  // Media Editor state
  const [mediaFilter, setMediaFilter] = useState<CmsMediaSection>('hero_slider');
  const [editingMedia, setEditingMedia] = useState<CmsMediaItem | null>(null);

  // Security / Password state
  const [currentPw, setCurrentPw] = useState('');
  const [newPw, setNewPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [newAdminUid, setNewAdminUid] = useState('');
  const [newAdminEmail, setNewAdminEmail] = useState('');

  useEffect(() => {
    setConfigDraft(siteConfig);
  }, [siteConfig]);

  const showSuccess = (text: string) => {
    setStatusBanner({ type: 'success', text });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showError = (err: unknown) => {
    const raw = err instanceof Error ? err.message : String(err);
    setStatusBanner({ type: 'error', text: raw });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (!authReady) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] flex items-center justify-center">
        <div className="w-10 h-10 rounded-full border-2 border-[#064E3B] border-t-transparent animate-spin" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="pt-32 pb-24 min-h-screen bg-[#FAF8F3] px-4 flex items-center justify-center">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 border border-[#C8A96A]/50 shadow-sm text-center space-y-5">
          <div className="w-14 h-14 rounded-full bg-[#064E3B]/10 text-[#064E3B] flex items-center justify-center mx-auto">
            <ShieldCheck className="w-7 h-7" />
          </div>
          <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C]">
            Akses Khusus Admin CMS
          </h1>
          <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed">
            Seluruh fitur edit tulisan, unggah foto, dan publikasi konten hanya tersedia bagi admin yang telah terautentikasi dan terverifikasi Firebase.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button
              type="button"
              onClick={onOpenLoginModal}
              className="px-6 py-3 bg-gradient-to-r from-[#065F46] to-[#059669] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm hover:brightness-110"
            >
              Login Admin Sekarang
            </button>
            <button
              type="button"
              onClick={onBackHome}
              className="px-6 py-3 border border-[#C8A96A]/60 text-[#063B2C] text-xs font-semibold rounded-full hover:bg-[#FAF8F3]"
            >
              Kembali ke Beranda
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleSaveConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusBanner(null);
    try {
      await saveSiteConfig(configDraft);
      showSuccess('Perubahan berhasil disimpan dan langsung dipublikasikan ke website.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleUploadConfigImage = async (
    file: File,
    targetField: 'heroImageUrl' | 'aboutProfileImageUrl' | 'logoUrl' | 'partnerProfileImageUrl',
    folder: string
  ) => {
    setBusy(true);
    setStatusBanner(null);
    try {
      const { imageUrl } = await uploadImageToStorage(file, folder);
      const updated = { ...configDraft, [targetField]: imageUrl };
      setConfigDraft(updated);
      await saveSiteConfig(updated);
      showSuccess('Gambar berhasil diunggah dan langsung dipublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const startNewService = (kind: ServiceKind) => {
    setEditingService({
      id: `${kind}-${Date.now()}`,
      kind,
      category:
        kind === 'program'
          ? 'Program Informasi Umroh'
          : kind === 'layanan'
          ? 'Layanan Konsultasi'
          : 'Bekal Calon Jamaah',
      title: '',
      summary: '',
      priceLabel: kind === 'program' ? 'Rincian Resmi Travel Berizin (Tanya via WA)' : '',
      durationLabel: kind === 'program' ? 'Sesuai Jadwal Keberangkatan Resmi' : '',
      imageUrl: '',
      imageAlt: '',
      points: [],
      order: services.length + 1,
    });
    setServicePointsText('');
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      const points = servicePointsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveServiceItem({ ...editingService, points });
      setEditingService(null);
      showSuccess('Data layanan/program berhasil disimpan ke website.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleUploadServiceImage = async (file: File) => {
    if (!editingService) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      const { imageUrl } = await uploadImageToStorage(file, 'services');
      setEditingService({ ...editingService, imageUrl });
      showSuccess('Foto program berhasil diunggah. Klik Simpan untuk mempublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const startNewArticle = () => {
    setEditingArticle({
      id: `artikel-${Date.now()}`,
      title: '',
      category: 'Tips Umroh',
      readTime: '4 min baca',
      image: '',
      imageAlt: '',
      featured: false,
      snippet: '',
      needsVerification: false,
      verificationNote: '',
      keyPoints: [],
      content: '',
    });
    setArticleOrder(articles.length + 1);
    setArticleKeyPointsText('');
  };

  const handleSaveArticle = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingArticle) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      const keyPoints = articleKeyPointsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean);
      await saveArticleItem({ ...editingArticle, keyPoints }, articleOrder);
      setEditingArticle(null);
      showSuccess('Artikel berhasil disimpan dan dipublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleUploadArticleImage = async (file: File) => {
    if (!editingArticle) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      const { imageUrl } = await uploadImageToStorage(file, 'articles');
      setEditingArticle({ ...editingArticle, image: imageUrl });
      showSuccess('Gambar artikel berhasil diunggah. Klik Simpan untuk mempublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const startNewMedia = (section: CmsMediaSection) => {
    const existingList =
      section === 'hero_slider'
        ? heroSliderMedia
        : section === 'hotel_taxi_slider'
        ? hotelTaxiSliderMedia
        : section === 'galeri_baitullah'
        ? baitullahMedia
        : section === 'hotel'
        ? hotelMedia
        : transportasiMedia;
    setEditingMedia({
      id: `${section}-${Date.now()}`,
      section,
      title: '',
      description: '',
      locationOrLabel:
        section === 'hero_slider'
          ? 'Beranda Utama'
          : section === 'hotel_taxi_slider'
          ? 'Hotel & Transportasi Tanah Suci'
          : section === 'hotel'
          ? 'Dokumentasi Hotel'
          : section === 'transportasi'
          ? 'Dokumentasi Transportasi'
          : 'Tanah Suci',
      imageUrl: '',
      alt: '',
      storagePath: '',
      order: existingList.length + 1,
    });
  };

  const handleUploadMediaFile = async (file: File) => {
    if (!editingMedia) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      const { imageUrl, storagePath } = await uploadImageToStorage(file, editingMedia.section);
      setEditingMedia({
        ...editingMedia,
        imageUrl,
        storagePath,
        alt: editingMedia.alt || editingMedia.title || file.name,
      });
      showSuccess('Foto berhasil diunggah ke Firebase Storage. Klik Simpan untuk mempublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleSaveMedia = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingMedia) return;
    setBusy(true);
    setStatusBanner(null);
    try {
      await saveMediaItem(editingMedia);
      setEditingMedia(null);
      showSuccess('Dokumentasi foto berhasil disimpan dan dipublikasikan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handlePasswordChange = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatusBanner(null);
    if (newPw.length < 8) {
      showError(new Error('Password baru minimal 8 karakter agar aman.'));
      return;
    }
    if (newPw !== confirmPw) {
      showError(new Error('Konfirmasi password baru tidak cocok.'));
      return;
    }
    setBusy(true);
    try {
      await changeAdminPassword(currentPw, newPw);
      setCurrentPw('');
      setNewPw('');
      setConfirmPw('');
      showSuccess('Password admin berhasil diperbarui di Firebase Authentication.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const handleGrantAdmin = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setStatusBanner(null);
    try {
      await grantAdminByUid(newAdminUid, newAdminEmail);
      setNewAdminUid('');
      setNewAdminEmail('');
      showSuccess('UID Admin baru berhasil didaftarkan.');
    } catch (err) {
      showError(err);
    } finally {
      setBusy(false);
    }
  };

  const activeMediaList =
    mediaFilter === 'hero_slider'
      ? heroSliderMedia
      : mediaFilter === 'hotel_taxi_slider'
      ? hotelTaxiSliderMedia
      : mediaFilter === 'galeri_baitullah'
      ? baitullahMedia
      : mediaFilter === 'hotel'
      ? hotelMedia
      : transportasiMedia;

  const isPasswordProvider = Boolean(
    currentUser?.providerData?.some((p) => p.providerId === 'password')
  );

  return (
    <div className="pt-24 sm:pt-28 pb-20 bg-[#FAF8F3] min-h-screen text-[#14221D]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Bar */}
        <div className="bg-gradient-to-r from-[#063B2C] to-[#04281E] text-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A]/45 shadow-md mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC793] font-semibold block mb-1">
              Dashboard CMS Admin · Firebase Secured
            </span>
            <h1 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
              Kelola Konten Farida Tour &amp; Travel
            </h1>
            <p className="text-xs text-[#D4DFDA] mt-1">
              Masuk sebagai: <strong className="text-white">{currentUser?.email}</strong>
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white/10 hover:bg-white/20 text-white border border-[#C8A96A]/40 text-xs font-semibold rounded-full transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Lihat Website</span>
            </button>
            <button
              type="button"
              onClick={() => void logoutAdmin().then(onBackHome)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-rose-900/60 hover:bg-rose-800 text-white border border-rose-400/40 text-xs font-semibold rounded-full transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>

        {/* Status Alert */}
        {statusBanner && (
          <div
            className={`mb-6 p-4 rounded-2xl border flex items-start gap-3 text-xs sm:text-sm ${
              statusBanner.type === 'success'
                ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                : 'bg-rose-50 border-rose-200 text-rose-950'
            }`}
          >
            {statusBanner.type === 'success' ? (
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
            )}
            <span className="leading-relaxed break-words">{statusBanner.text}</span>
          </div>
        )}

        {/* Navigation Tabs (Mobile-friendly scrollable) */}
        <div className="flex flex-wrap gap-2 mb-8">
          {(
            [
              { id: 'teks', label: 'Tulisan & Gambar Utama', icon: FileText },
              { id: 'kontak', label: 'WhatsApp & Kontak', icon: PhoneCall },
              { id: 'layanan', label: 'Layanan Umroh & Haji', icon: Compass },
              { id: 'artikel', label: 'Artikel & Blog', icon: BookOpen },
              { id: 'galeri', label: 'Slider Beranda & Hotel · Galeri', icon: ImageIcon },
              { id: 'keamanan', label: 'Keamanan & Password', icon: KeyRound },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => {
                  setActiveTab(tab.id);
                  setStatusBanner(null);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-xs font-semibold border transition-all ${
                  active
                    ? 'bg-[#064E3B] text-white border-[#C8A96A]/60 shadow-sm'
                    : 'bg-white text-[#44564F] border-[#E5DEC9] hover:border-[#C8A96A] hover:text-[#063B2C]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: TULISAN & GAMBAR UTAMA */}
        {activeTab === 'teks' && (
          <form onSubmit={handleSaveConfig} className="bg-white rounded-3xl p-6 sm:p-9 border border-[#C8A96A]/40 shadow-sm space-y-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E5DEC9]">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                  Edit Tulisan, Deskripsi &amp; Foto Utama
                </h2>
                <p className="text-xs text-[#5C6F67] mt-1">
                  Perubahan langsung diperbarui di halaman publik setelah Anda menekan tombol simpan.
                </p>
              </div>
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#065F46] to-[#059669] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm hover:brightness-110 disabled:opacity-60"
              >
                <Save className="w-4 h-4 text-[#DFC793]" />
                <span>{busy ? 'Menyimpan...' : 'Simpan & Publikasikan'}</span>
              </button>
            </div>

            {/* Hero Section */}
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7F43]">
                1. Bagian Beranda / Hero
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Nama Brand</label>
                  <input
                    type="text"
                    required
                    value={configDraft.brandName}
                    onChange={(e) => setConfigDraft({ ...configDraft, brandName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Label Kota</label>
                  <input
                    type="text"
                    value={configDraft.cityLabel}
                    onChange={(e) => setConfigDraft({ ...configDraft, cityLabel: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Tagline Resmi Travel</label>
                <input
                  type="text"
                  value={configDraft.tagline}
                  onChange={(e) => setConfigDraft({ ...configDraft, tagline: e.target.value })}
                  placeholder="Menemani Perjalanan Ibadah Anda dengan Amanah dan Penuh Makna."
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-3">
                <label className="block text-xs font-semibold text-[#063B2C]">
                  Logo Website (Tampil di Navbar, Beranda &amp; Footer — kosongkan untuk Logo Ka&apos;bah Bawaan)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  {configDraft.logoUrl && (
                    <div className="w-10 h-10 rounded-xl bg-[#0D0D0D] border border-[#C8A96A] flex items-center justify-center overflow-hidden shrink-0">
                      <img
                        src={configDraft.logoUrl}
                        alt="Pratinjau Logo"
                        className="w-full h-full object-contain p-1"
                      />
                    </div>
                  )}
                  <input
                    type="text"
                    placeholder="Kosongkan untuk Logo Ka'bah Bawaan atau tempel URL logo"
                    value={configDraft.logoUrl}
                    onChange={(e) => setConfigDraft({ ...configDraft, logoUrl: e.target.value })}
                    className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer hover:brightness-110 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Logo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleUploadConfigImage(f, 'logoUrl', 'logo');
                      }}
                    />
                  </label>
                  {configDraft.logoUrl && (
                    <button
                      type="button"
                      onClick={() => setConfigDraft({ ...configDraft, logoUrl: '' })}
                      className="text-xs text-rose-700 hover:underline px-2 shrink-0"
                    >
                      Reset ke Logo Ka&apos;bah
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Judul Utama Hero</label>
                <input
                  type="text"
                  required
                  value={configDraft.heroTitle}
                  onChange={(e) => setConfigDraft({ ...configDraft, heroTitle: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Deskripsi Hero</label>
                <textarea
                  rows={2}
                  required
                  value={configDraft.heroSubtitle}
                  onChange={(e) => setConfigDraft({ ...configDraft, heroSubtitle: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-3">
                <label className="block text-xs font-semibold text-[#063B2C]">
                  Foto Latar Hero (Ganti dengan unggah gambar atau URL)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    type="text"
                    placeholder="URL gambar Hero"
                    value={configDraft.heroImageUrl}
                    onChange={(e) => setConfigDraft({ ...configDraft, heroImageUrl: e.target.value })}
                    className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer hover:brightness-110 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Foto Hero</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleUploadConfigImage(f, 'heroImageUrl', 'hero');
                      }}
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* About Section */}
            <div className="space-y-4 pt-6 border-t border-[#E5DEC9]">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7F43]">
                2. Profil Singkat &amp; Foto Hj. IDA R
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Nama Pemilik</label>
                  <input
                    type="text"
                    required
                    value={configDraft.ownerName}
                    onChange={(e) => setConfigDraft({ ...configDraft, ownerName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Judul Bagian Profil</label>
                  <input
                    type="text"
                    value={configDraft.aboutHeading}
                    onChange={(e) => setConfigDraft({ ...configDraft, aboutHeading: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Kutipan Sambutan Profil</label>
                <textarea
                  rows={3}
                  value={configDraft.aboutQuote}
                  onChange={(e) => setConfigDraft({ ...configDraft, aboutQuote: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-3">
                <label className="block text-xs font-semibold text-[#063B2C]">
                  Foto Profil Asli (Tampil di kartu profil beranda)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    type="text"
                    placeholder="Kosongkan untuk reset atau tempel URL foto profil"
                    value={configDraft.aboutProfileImageUrl}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, aboutProfileImageUrl: e.target.value })
                    }
                    className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer hover:brightness-110 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Foto Profil</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleUploadConfigImage(f, 'aboutProfileImageUrl', 'profil');
                      }}
                    />
                  </label>
                  {configDraft.aboutProfileImageUrl && (
                    <button
                      type="button"
                      onClick={() => setConfigDraft({ ...configDraft, aboutProfileImageUrl: '' })}
                      className="text-xs text-rose-700 hover:underline px-2"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Section Headings & Disclaimer */}
            <div className="space-y-4 pt-6 border-t border-[#E5DEC9]">
              <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7F43]">
                3. Judul Bagian Paket, Galeri, Panduan, Fasilitas &amp; Disclaimer
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Judul Bagian Paket &amp; Layanan</label>
                  <input
                    type="text"
                    value={configDraft.paketHeading}
                    onChange={(e) => setConfigDraft({ ...configDraft, paketHeading: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Judul Bagian Galeri &amp; Artikel</label>
                  <input
                    type="text"
                    value={configDraft.galeriHeading}
                    onChange={(e) => setConfigDraft({ ...configDraft, galeriHeading: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Deskripsi Bagian Paket</label>
                  <textarea
                    rows={2}
                    value={configDraft.paketDesc}
                    onChange={(e) => setConfigDraft({ ...configDraft, paketDesc: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Deskripsi Bagian Galeri</label>
                  <textarea
                    rows={2}
                    value={configDraft.galeriDesc}
                    onChange={(e) => setConfigDraft({ ...configDraft, galeriDesc: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Ringkasan Panduan di Beranda</label>
                  <input
                    type="text"
                    value={configDraft.panduanDesc}
                    onChange={(e) => setConfigDraft({ ...configDraft, panduanDesc: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Ringkasan Fasilitas di Beranda</label>
                  <input
                    type="text"
                    value={configDraft.fasilitasDesc}
                    onChange={(e) => setConfigDraft({ ...configDraft, fasilitasDesc: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                  Teks Penafian Resmi (Disclaimer Footer)
                </label>
                <textarea
                  rows={2}
                  required
                  value={configDraft.disclaimerText}
                  onChange={(e) => setConfigDraft({ ...configDraft, disclaimerText: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
            </div>

            <div className="pt-4 flex justify-end">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm hover:brightness-110 disabled:opacity-60"
              >
                <Save className="w-4 h-4 text-[#DFC793]" />
                <span>Simpan &amp; Publikasikan Perubahan</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 2: WHATSAPP & KONTAK */}
        {activeTab === 'kontak' && (
          <form onSubmit={handleSaveConfig} className="bg-white rounded-3xl p-6 sm:p-9 border border-[#C8A96A]/40 shadow-sm space-y-6">
            <div className="pb-4 border-b border-[#E5DEC9]">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                Kelola Nomor WhatsApp, Email &amp; Alamat
              </h2>
              <p className="text-xs text-[#5C6F67] mt-1">
                Perubahan nomor WhatsApp otomatis memperbarui seluruh tombol konsultasi, formulir, dan tombol melayang di website.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                  Nomor WhatsApp Format Internasional (Angka Saja, Misal: 6285861275083)
                </label>
                <input
                  type="text"
                  required
                  value={configDraft.whatsappNumber}
                  onChange={(e) => setConfigDraft({ ...configDraft, whatsappNumber: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                  Tampilan Nomor WhatsApp di Website (Misal: 085861275083)
                </label>
                <input
                  type="text"
                  required
                  value={configDraft.whatsappDisplay}
                  onChange={(e) => setConfigDraft({ ...configDraft, whatsappDisplay: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                Pesan Pembuka Otomatis WhatsApp
              </label>
              <input
                type="text"
                value={configDraft.whatsappDefaultMessage}
                onChange={(e) => setConfigDraft({ ...configDraft, whatsappDefaultMessage: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Email Kontak Resmi</label>
                <input
                  type="email"
                  required
                  value={configDraft.email}
                  onChange={(e) => setConfigDraft({ ...configDraft, email: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Wilayah Layanan</label>
                <input
                  type="text"
                  value={configDraft.serviceAreaText}
                  onChange={(e) => setConfigDraft({ ...configDraft, serviceAreaText: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Nama Lokasi Konsultasi</label>
                <input
                  type="text"
                  required
                  value={configDraft.addressName}
                  onChange={(e) => setConfigDraft({ ...configDraft, addressName: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Link Google Maps</label>
                <input
                  type="url"
                  value={configDraft.mapsShareUrl}
                  onChange={(e) => setConfigDraft({ ...configDraft, mapsShareUrl: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#063B2C] mb-1">Detail Alamat Lengkap</label>
              <input
                type="text"
                value={configDraft.addressDetail}
                onChange={(e) => setConfigDraft({ ...configDraft, addressDetail: e.target.value })}
                className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
              />
            </div>

            {/* Booking Hotel & Taxi Makkah - Madinah */}
            <div className="pt-6 border-t border-[#E5DEC9] space-y-5">
              <div>
                <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7F43]">
                  Booking Hotel &amp; Taxi Makkah – Madinah
                </h3>
                <p className="text-xs text-[#5C6F67] mt-1">
                  Pengaturan kontak pemesanan hotel &amp; transportasi Tanah Suci yang tampil di halaman utama, halaman Fasilitas, dan Kontak.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Judul Layanan</label>
                  <input
                    type="text"
                    value={configDraft.hotelTaxiTitle}
                    onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiTitle: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">Contact Person</label>
                  <input
                    type="text"
                    value={configDraft.hotelTaxiContactName}
                    onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiContactName: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                    Nomor WhatsApp (Angka Saja, Misal: 966567744379)
                  </label>
                  <input
                    type="text"
                    value={configDraft.hotelTaxiWhatsappNumber}
                    onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiWhatsappNumber: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                    Tampilan Nomor WhatsApp (Misal: +966 56 774 4379)
                  </label>
                  <input
                    type="text"
                    value={configDraft.hotelTaxiWhatsappDisplay}
                    onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiWhatsappDisplay: e.target.value })}
                    className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">
                  Daftar Layanan (Satu poin per baris)
                </label>
                <textarea
                  rows={5}
                  value={configDraft.hotelTaxiServices}
                  onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiServices: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#063B2C] mb-1">Catatan Pemesanan</label>
                <input
                  type="text"
                  value={configDraft.hotelTaxiNote}
                  onChange={(e) => setConfigDraft({ ...configDraft, hotelTaxiNote: e.target.value })}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                />
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-3">
                <label className="block text-xs font-semibold text-[#063B2C]">
                  Foto Profil Mitra Agen (H ASHRAF B — opsional, gunakan foto asli)
                </label>
                <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    type="text"
                    placeholder="Kosongkan atau tempel URL foto profil H Ashraf B"
                    value={configDraft.partnerProfileImageUrl}
                    onChange={(e) =>
                      setConfigDraft({ ...configDraft, partnerProfileImageUrl: e.target.value })
                    }
                    className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer hover:brightness-110 shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Foto Mitra</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleUploadConfigImage(f, 'partnerProfileImageUrl', 'mitra');
                      }}
                    />
                  </label>
                  {configDraft.partnerProfileImageUrl && (
                    <button
                      type="button"
                      onClick={() => setConfigDraft({ ...configDraft, partnerProfileImageUrl: '' })}
                      className="text-xs text-rose-700 hover:underline px-2 shrink-0"
                    >
                      Hapus Foto
                    </button>
                  )}
                </div>
              </div>
            </div>

            <div className="pt-2 flex justify-end">
              <button
                type="submit"
                disabled={busy}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] text-white text-xs font-bold uppercase tracking-wider rounded-full shadow-sm hover:brightness-110 disabled:opacity-60"
              >
                <Save className="w-4 h-4 text-[#DFC793]" />
                <span>Simpan &amp; Publikasikan Kontak</span>
              </button>
            </div>
          </form>
        )}

        {/* TAB 3: LAYANAN UMROH & HAJI */}
        {activeTab === 'layanan' && (
          <div className="space-y-6">
            {!hasFirestoreServices && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="flex items-start gap-3">
                  <Database className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-950 leading-relaxed">
                    Daftar program, layanan, dan panduan di bawah masih menggunakan data bawaan aplikasi. Klik tombol di kanan jika ingin menyalin semua data bawaan ke Firestore agar dapat diedit atau dihapus satu per satu.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await seedDefaultServicesToCms();
                      showSuccess('Data program, layanan, dan panduan bawaan berhasil disalin ke CMS.');
                    } catch (err) {
                      showError(err);
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="px-5 py-2.5 bg-[#064E3B] text-white font-bold rounded-full whitespace-nowrap hover:brightness-110"
                >
                  Salin Data Bawaan ke CMS
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                Daftar Program, Layanan &amp; Panduan ({services.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={() => startNewService('program')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#064E3B] text-white text-xs font-bold rounded-full hover:brightness-110"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Program</span>
                </button>
                <button
                  type="button"
                  onClick={() => startNewService('layanan')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#C8A96A] text-[#063B2C] text-xs font-bold rounded-full hover:bg-[#FAF8F3]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Layanan</span>
                </button>
                <button
                  type="button"
                  onClick={() => startNewService('panduan')}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-white border border-[#C8A96A] text-[#063B2C] text-xs font-bold rounded-full hover:bg-[#FAF8F3]"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah Panduan</span>
                </button>
              </div>
            </div>

            {editingService && (
              <form onSubmit={handleSaveService} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A] shadow-md space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5DEC9]">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C]">
                    Edit Item ({editingService.kind.toUpperCase()})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="text-xs text-[#5C6F67] hover:text-[#063B2C]"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Jenis</label>
                    <select
                      value={editingService.kind}
                      onChange={(e) => setEditingService({ ...editingService, kind: e.target.value as ServiceKind })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    >
                      <option value="program">Program Umroh / Haji (Kartu Foto)</option>
                      <option value="layanan">Layanan Konsultasi</option>
                      <option value="panduan">Panduan Edukasi</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Kategori / Subjudul</label>
                    <input
                      type="text"
                      required
                      value={editingService.category}
                      onChange={(e) => setEditingService({ ...editingService, category: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Urutan Tampil</label>
                    <input
                      type="number"
                      value={editingService.order}
                      onChange={(e) => setEditingService({ ...editingService, order: Number(e.target.value) })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Judul</label>
                  <input
                    type="text"
                    required
                    value={editingService.title}
                    onChange={(e) => setEditingService({ ...editingService, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Ringkasan Deskripsi</label>
                  <textarea
                    rows={2}
                    required
                    value={editingService.summary}
                    onChange={(e) => setEditingService({ ...editingService, summary: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                {editingService.kind === 'program' && (
                  <>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold mb-1">Label Estimasi Biaya</label>
                        <input
                          type="text"
                          value={editingService.priceLabel || ''}
                          onChange={(e) => setEditingService({ ...editingService, priceLabel: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold mb-1">Label Durasi Program</label>
                        <input
                          type="text"
                          value={editingService.durationLabel || ''}
                          onChange={(e) => setEditingService({ ...editingService, durationLabel: e.target.value })}
                          className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                        />
                      </div>
                    </div>
                    <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                      <input
                        type="text"
                        placeholder="URL gambar program"
                        value={editingService.imageUrl || ''}
                        onChange={(e) => setEditingService({ ...editingService, imageUrl: e.target.value })}
                        className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                      />
                      <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer shrink-0">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Unggah Foto</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) void handleUploadServiceImage(f);
                          }}
                        />
                      </label>
                    </div>
                  </>
                )}

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Poin-Poin Penjelasan (1 baris = 1 poin, maks. 15 baris)
                  </label>
                  <textarea
                    rows={4}
                    value={servicePointsText}
                    onChange={(e) => setServicePointsText(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingService(null)}
                    className="px-5 py-2.5 border border-[#E5DEC9] rounded-full text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 bg-gradient-to-r from-[#065F46] to-[#059669] text-white rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Simpan Layanan
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {services.map((srv) => (
                <div
                  key={srv.id}
                  className="bg-white rounded-2xl p-5 border border-[#E5DEC9] flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#9E7F43]">
                        {srv.kind} · {srv.category}
                      </span>
                      <span className="text-[11px] text-[#5C6F67]">Urutan #{srv.order}</span>
                    </div>
                    <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C] mb-1.5">
                      {srv.title}
                    </h3>
                    <p className="text-xs text-[#44564F] line-clamp-2">{srv.summary}</p>
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-[#EFE9D8]">
                    <button
                      type="button"
                      onClick={() => {
                        setEditingService(srv);
                        setServicePointsText(srv.points.join('\n'));
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 bg-[#FAF8F3] hover:bg-[#064E3B]/10 text-[#063B2C] text-xs font-semibold rounded-full border border-[#C8A96A]/45"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      disabled={busy || !hasFirestoreServices}
                      onClick={async () => {
                        setBusy(true);
                        try {
                          await deleteServiceItem(srv.id);
                          showSuccess('Item layanan dihapus.');
                        } catch (err) {
                          showError(err);
                        } finally {
                          setBusy(false);
                        }
                      }}
                      className="inline-flex items-center gap-1 px-3.5 py-1.5 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-full disabled:opacity-40"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: ARTIKEL & BLOG */}
        {activeTab === 'artikel' && (
          <div className="space-y-6">
            {!hasFirestoreArticles && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
                <div className="flex items-start gap-3">
                  <Database className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                  <p className="text-amber-950 leading-relaxed">
                    Artikel di bawah berasal dari data bawaan. Klik tombol di kanan untuk menyalin seluruh 8 artikel bawaan ke Firestore agar bisa diedit atau dihapus secara penuh.
                  </p>
                </div>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await seedDefaultArticlesToCms();
                      showSuccess('8 artikel bawaan berhasil disalin ke CMS.');
                    } catch (err) {
                      showError(err);
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="px-5 py-2.5 bg-[#064E3B] text-white font-bold rounded-full whitespace-nowrap hover:brightness-110"
                >
                  Salin Artikel Bawaan ke CMS
                </button>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                Kelola Artikel Blog &amp; Pilihan Beranda ({articles.length})
              </h2>
              <button
                type="button"
                onClick={startNewArticle}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#064E3B] text-white text-xs font-bold rounded-full hover:brightness-110"
              >
                <Plus className="w-4 h-4" />
                <span>Tambah Artikel Baru</span>
              </button>
            </div>

            {editingArticle && (
              <form onSubmit={handleSaveArticle} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A] shadow-md space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5DEC9]">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C]">
                    Editor Artikel
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="text-xs text-[#5C6F67]"
                  >
                    Batal
                  </button>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Judul Artikel</label>
                  <input
                    type="text"
                    required
                    value={editingArticle.title}
                    onChange={(e) => setEditingArticle({ ...editingArticle, title: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Kategori</label>
                    <select
                      value={editingArticle.category}
                      onChange={(e) =>
                        setEditingArticle({
                          ...editingArticle,
                          category: e.target.value as ArticleItem['category'],
                        })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    >
                      <option value="Tips Umroh">Tips Umroh</option>
                      <option value="Informasi Haji">Informasi Haji</option>
                      <option value="Persiapan Keberangkatan">Persiapan Keberangkatan</option>
                      <option value="Edukasi Keuangan">Edukasi Keuangan</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Waktu Baca</label>
                    <input
                      type="text"
                      value={editingArticle.readTime}
                      onChange={(e) => setEditingArticle({ ...editingArticle, readTime: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Urutan Tampil</label>
                    <input
                      type="number"
                      value={articleOrder}
                      onChange={(e) => setArticleOrder(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap gap-6 py-1 text-xs font-semibold">
                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingArticle.featured}
                      onChange={(e) => setEditingArticle({ ...editingArticle, featured: e.target.checked })}
                      className="rounded border-[#C8A96A]"
                    />
                    <span>Tampilkan di Artikel Pilihan Beranda (maks. 3 artikel tampil)</span>
                  </label>

                  <label className="inline-flex items-center gap-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={editingArticle.needsVerification}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, needsVerification: e.target.checked })
                      }
                      className="rounded border-[#C8A96A]"
                    />
                    <span>Tampilkan Catatan Verifikasi Resmi</span>
                  </label>
                </div>

                {editingArticle.needsVerification && (
                  <div>
                    <label className="block text-xs font-semibold mb-1">Catatan Verifikasi</label>
                    <input
                      type="text"
                      value={editingArticle.verificationNote || ''}
                      onChange={(e) =>
                        setEditingArticle({ ...editingArticle, verificationNote: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                )}

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                  <input
                    type="text"
                    placeholder="URL thumbnail artikel"
                    value={editingArticle.image}
                    onChange={(e) => setEditingArticle({ ...editingArticle, image: e.target.value })}
                    className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                  />
                  <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Unggah Gambar Artikel</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (f) void handleUploadArticleImage(f);
                      }}
                    />
                  </label>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Ringkasan Singkat (Snippet Blog)</label>
                  <textarea
                    rows={2}
                    required
                    value={editingArticle.snippet}
                    onChange={(e) => setEditingArticle({ ...editingArticle, snippet: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Poin Ringkasan (1 baris = 1 poin, maks. 10 baris)
                  </label>
                  <textarea
                    rows={3}
                    value={articleKeyPointsText}
                    onChange={(e) => setArticleKeyPointsText(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">Isi Lengkap Artikel</label>
                  <textarea
                    rows={7}
                    required
                    value={editingArticle.content}
                    onChange={(e) => setEditingArticle({ ...editingArticle, content: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingArticle(null)}
                    className="px-5 py-2.5 border border-[#E5DEC9] rounded-full text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 bg-gradient-to-r from-[#065F46] to-[#059669] text-white rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Simpan Artikel
                  </button>
                </div>
              </form>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {articles.map((art, idx) => (
                <div
                  key={art.id}
                  className="bg-white rounded-2xl p-4 border border-[#E5DEC9] flex gap-4 justify-between items-start"
                >
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    className="w-20 h-20 rounded-xl object-cover shrink-0 bg-[#04281E]"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] mb-1">
                      <span className="font-bold text-[#065F46]">{art.category}</span>
                      {art.featured && (
                        <span className="px-2 py-0.5 rounded-full bg-[#C8A96A]/25 text-[#9E7F43] font-semibold">
                          Pilihan Beranda
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif-luxury text-base font-bold text-[#063B2C] line-clamp-2 mb-2">
                      {art.title}
                    </h3>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingArticle(art);
                          setArticleOrder(idx + 1);
                          setArticleKeyPointsText(art.keyPoints.join('\n'));
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 bg-[#FAF8F3] text-[#063B2C] text-xs font-semibold rounded-full border border-[#C8A96A]/45"
                      >
                        <Edit3 className="w-3 h-3" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        disabled={busy || !hasFirestoreArticles}
                        onClick={async () => {
                          setBusy(true);
                          try {
                            await deleteArticleItem(art.id);
                            showSuccess('Artikel berhasil dihapus.');
                          } catch (err) {
                            showError(err);
                          } finally {
                            setBusy(false);
                          }
                        }}
                        className="inline-flex items-center gap-1 px-3 py-1 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-full disabled:opacity-40"
                      >
                        <Trash2 className="w-3 h-3" />
                        <span>Hapus</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: GALERI, HOTEL & TRANSPORTASI */}
        {activeTab === 'galeri' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: 'hero_slider', label: 'Slider Beranda (Halaman 1)' },
                    { id: 'hotel_taxi_slider', label: 'Slider Hotel & Taxi' },
                    { id: 'hotel', label: 'Dokumentasi Hotel' },
                    { id: 'transportasi', label: 'Transportasi Travel' },
                    { id: 'galeri_baitullah', label: 'Galeri Baitullah Beranda' },
                  ] as const
                ).map((sub) => (
                  <button
                    key={sub.id}
                    type="button"
                    onClick={() => {
                      setMediaFilter(sub.id);
                      setEditingMedia(null);
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
                      mediaFilter === sub.id
                        ? 'bg-[#064E3B] text-white border-[#C8A96A]'
                        : 'bg-white text-[#44564F] border-[#E5DEC9]'
                    }`}
                  >
                    {sub.label}
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => startNewMedia(mediaFilter)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#064E3B] text-white text-xs font-bold rounded-full hover:brightness-110"
              >
                <Plus className="w-4 h-4" />
                <span>
                  {mediaFilter === 'hero_slider' || mediaFilter === 'hotel_taxi_slider'
                    ? 'Tambah Foto Slider'
                    : 'Tambah Foto Asli'}
                </span>
              </button>
            </div>

            {mediaFilter === 'hero_slider' && (
              <div className="bg-[#063B2C]/5 border border-[#C8A96A]/45 rounded-2xl p-4 text-xs text-[#063B2C] leading-relaxed">
                Foto pada tab <strong>Slider Beranda (Halaman 1)</strong> tampil tepat di bawah header/navbar (3 foto sekaligus dalam satu baris). {!hasFirestoreHeroSlider ? 'Saat ini menampilkan 3 gambar contoh awal — Anda bisa langsung menambah, mengganti, mengubah urutan, atau menghapus dan perubahan otomatis tersimpan permanen di Firebase.' : 'Seluruh perubahan tersimpan permanen di Firebase Storage & Firestore.'}
              </div>
            )}

            {mediaFilter === 'hotel_taxi_slider' && (
              <div className="bg-[#063B2C]/5 border border-[#C8A96A]/45 rounded-2xl p-4 text-xs text-[#063B2C] leading-relaxed">
                Foto yang diunggah pada tab <strong>Slider Hotel &amp; Taxi</strong> otomatis tampil sebagai slider horizontal yang dapat digeser di HP pada bagian Layanan Hotel &amp; Taxi, lengkap dengan judul, deskripsi, dan urutan tampil.
              </div>
            )}

            {mediaFilter === 'galeri_baitullah' && !hasFirestoreBaitullahMedia && (
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
                <span className="text-amber-950">
                  Galeri Baitullah saat ini memakai 5 foto bawaan. Salin ke CMS untuk mengganti atau menghapus foto bawaan.
                </span>
                <button
                  type="button"
                  disabled={busy}
                  onClick={async () => {
                    setBusy(true);
                    try {
                      await seedDefaultGalleryToCms();
                      showSuccess('5 foto Galeri Baitullah bawaan berhasil disalin ke CMS.');
                    } catch (err) {
                      showError(err);
                    } finally {
                      setBusy(false);
                    }
                  }}
                  className="px-4 py-2 bg-[#064E3B] text-white font-bold rounded-full whitespace-nowrap"
                >
                  Salin Foto Bawaan ke CMS
                </button>
              </div>
            )}

            {editingMedia && (
              <form onSubmit={handleSaveMedia} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A] shadow-md space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-[#E5DEC9]">
                  <h3 className="font-serif-luxury text-xl font-bold text-[#063B2C]">
                    Tambah / Ganti Foto ({editingMedia.section === 'hero_slider' ? 'Slider Beranda' : editingMedia.section === 'hotel_taxi_slider' ? 'Slider Hotel & Taxi' : editingMedia.section})
                  </h3>
                  <button
                    type="button"
                    onClick={() => setEditingMedia(null)}
                    className="text-xs text-[#5C6F67]"
                  >
                    Batal
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Judul Foto</label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Hotel Dekat Pelataran Haram / Armada GMC Yukon"
                      value={editingMedia.title}
                      onChange={(e) => setEditingMedia({ ...editingMedia, title: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Label Lokasi / Kategori</label>
                    <input
                      type="text"
                      placeholder="Contoh: Hotel Makkah / Taxi Madinah"
                      value={editingMedia.locationOrLabel || ''}
                      onChange={(e) =>
                        setEditingMedia({ ...editingMedia, locationOrLabel: e.target.value })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold mb-1">
                    Deskripsi Foto (Tampil di bawah judul pada slider)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Jelaskan secara singkat hotel, lokasi, atau armada transportasi pada foto ini..."
                    value={editingMedia.description || ''}
                    onChange={(e) =>
                      setEditingMedia({ ...editingMedia, description: e.target.value })
                    }
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] space-y-3">
                  <label className="block text-xs font-semibold">
                    Unggah Foto Asli (Maks 5 MB) atau Tempelkan URL Gambar
                  </label>
                  <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
                    <input
                      type="text"
                      required
                      placeholder="https://... (terisi otomatis setelah unggah foto)"
                      value={editingMedia.imageUrl}
                      onChange={(e) => setEditingMedia({ ...editingMedia, imageUrl: e.target.value })}
                      className="flex-1 w-full px-3.5 py-2 text-xs bg-white rounded-xl border border-[#E5DEC9]"
                    />
                    <label className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#064E3B] text-white text-xs font-semibold rounded-full cursor-pointer shrink-0">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Pilih &amp; Unggah Foto</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) void handleUploadMediaFile(f);
                        }}
                      />
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold mb-1">Teks Alternatif (Alt Text)</label>
                    <input
                      type="text"
                      required
                      value={editingMedia.alt}
                      onChange={(e) => setEditingMedia({ ...editingMedia, alt: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold mb-1">Urutan Tampil (Angka Kecil Tampil Lebih Awal)</label>
                    <input
                      type="number"
                      value={editingMedia.order}
                      onChange={(e) =>
                        setEditingMedia({ ...editingMedia, order: Number(e.target.value) })
                      }
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                    />
                  </div>
                </div>

                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingMedia(null)}
                    className="px-5 py-2.5 border border-[#E5DEC9] rounded-full text-xs font-semibold"
                  >
                    Batal
                  </button>
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-6 py-2.5 bg-gradient-to-r from-[#065F46] to-[#059669] text-white rounded-full text-xs font-bold uppercase tracking-wider"
                  >
                    Simpan &amp; Publikasikan Foto
                  </button>
                </div>
              </form>
            )}

            {activeMediaList.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 border border-dashed border-[#C8A96A] text-center space-y-2">
                <p className="font-serif-luxury text-xl font-bold text-[#063B2C]">
                  Belum Ada Foto Asli Diunggah
                </p>
                <p className="text-xs text-[#5C6F67] max-w-md mx-auto">
                  Klik tombol &ldquo;{mediaFilter === 'hotel_taxi_slider' ? 'Tambah Foto Slider' : 'Tambah Foto Asli'}&rdquo; di atas untuk mengunggah foto dokumentasi langsung dari perangkat Anda.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeMediaList.map((med, idx) => (
                  <div
                    key={med.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#E5DEC9] shadow-2xs flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[4/3] bg-[#04281E] relative">
                        <img
                          src={med.imageUrl}
                          alt={med.alt}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full bg-[#04281E]/85 border border-[#C8A96A]/60 text-[10px] font-bold text-[#DFC793]">
                          Urutan #{idx + 1}
                        </span>
                      </div>
                      <div className="p-4 space-y-1">
                        {med.locationOrLabel && (
                          <span className="text-[11px] font-semibold text-[#9E7F43] block">
                            {med.locationOrLabel}
                          </span>
                        )}
                        <h4 className="font-serif-luxury text-lg font-bold text-[#063B2C]">
                          {med.title}
                        </h4>
                        {med.description && (
                          <p className="text-xs text-[#5C6F67] line-clamp-2 leading-relaxed">
                            {med.description}
                          </p>
                        )}
                      </div>
                    </div>
                    <div className="px-4 pb-4 pt-2 border-t border-[#F2ECE0] flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          disabled={
                            busy ||
                            idx === 0 ||
                            (mediaFilter === 'galeri_baitullah' && !hasFirestoreBaitullahMedia)
                          }
                          onClick={async () => {
                            const prev = activeMediaList[idx - 1];
                            if (!prev) return;
                            setBusy(true);
                            try {
                              await swapMediaOrder(med, idx, prev, idx + 1);
                              showSuccess('Urutan foto berhasil diperbarui.');
                            } catch (err) {
                              showError(err);
                            } finally {
                              setBusy(false);
                            }
                          }}
                          title="Geser lebih awal"
                          aria-label="Geser urutan ke atas"
                          className="p-1.5 rounded-full bg-[#FAF8F3] border border-[#E5DEC9] text-[#063B2C] hover:border-[#C8A96A] disabled:opacity-35"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          disabled={
                            busy ||
                            idx === activeMediaList.length - 1 ||
                            (mediaFilter === 'galeri_baitullah' && !hasFirestoreBaitullahMedia)
                          }
                          onClick={async () => {
                            const next = activeMediaList[idx + 1];
                            if (!next) return;
                            setBusy(true);
                            try {
                              await swapMediaOrder(med, idx + 2, next, idx + 1);
                              showSuccess('Urutan foto berhasil diperbarui.');
                            } catch (err) {
                              showError(err);
                            } finally {
                              setBusy(false);
                            }
                          }}
                          title="Geser lebih akhir"
                          aria-label="Geser urutan ke bawah"
                          className="p-1.5 rounded-full bg-[#FAF8F3] border border-[#E5DEC9] text-[#063B2C] hover:border-[#C8A96A] disabled:opacity-35"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingMedia(med)}
                          className="inline-flex items-center gap-1 px-3 py-1 bg-[#FAF8F3] text-[#063B2C] text-xs font-semibold rounded-full border border-[#C8A96A]/45"
                        >
                          <Edit3 className="w-3 h-3" />
                          <span>Edit / Ganti</span>
                        </button>
                        <button
                          type="button"
                          disabled={
                            busy || (mediaFilter === 'galeri_baitullah' && !hasFirestoreBaitullahMedia)
                          }
                          onClick={async () => {
                            setBusy(true);
                            try {
                              await deleteMediaItem(med);
                              showSuccess('Foto dokumentasi dihapus.');
                            } catch (err) {
                              showError(err);
                            } finally {
                              setBusy(false);
                            }
                          }}
                          className="inline-flex items-center gap-1 px-3 py-1 text-rose-700 hover:bg-rose-50 text-xs font-semibold rounded-full disabled:opacity-40"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Hapus</span>
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 6: KEAMANAN & GANTI PASSWORD */}
        {activeTab === 'keamanan' && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            <form onSubmit={handlePasswordChange} className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A]/40 shadow-sm space-y-5">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                  Ganti Password Admin
                </h2>
                <p className="text-xs text-[#5C6F67] mt-1">
                  Password dikelola langsung oleh Firebase Authentication (tidak pernah disimpan di kode aplikasi).
                </p>
              </div>

              {!isPasswordProvider && (
                <div className="p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-xs text-amber-950 leading-relaxed">
                  Anda saat ini login menggunakan Google Sign-In. Perubahan password hanya berlaku untuk akun yang masuk menggunakan ID/Email &amp; Password.
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold mb-1">Password Saat Ini</label>
                <input
                  type="password"
                  required
                  disabled={!isPasswordProvider}
                  value={currentPw}
                  onChange={(e) => setCurrentPw(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Password Baru (min. 8 karakter)</label>
                <input
                  type="password"
                  required
                  disabled={!isPasswordProvider}
                  value={newPw}
                  onChange={(e) => setNewPw(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] disabled:opacity-50"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold mb-1">Konfirmasi Password Baru</label>
                <input
                  type="password"
                  required
                  disabled={!isPasswordProvider}
                  value={confirmPw}
                  onChange={(e) => setConfirmPw(e.target.value)}
                  className="w-full px-4 py-2.5 text-sm bg-[#FAF8F3] rounded-xl border border-[#E5DEC9] disabled:opacity-50"
                />
              </div>

              <button
                type="submit"
                disabled={busy || !isPasswordProvider}
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#065F46] to-[#059669] text-white text-xs font-bold uppercase tracking-wider rounded-full disabled:opacity-50"
              >
                <KeyRound className="w-4 h-4 text-[#DFC793]" />
                <span>Perbarui Password</span>
              </button>
            </form>

            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#C8A96A]/40 shadow-sm space-y-5">
              <div>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                  Status Autentikasi &amp; Hak Akses
                </h2>
                <p className="text-xs text-[#5C6F67] mt-1">
                  Keamanan dijaga oleh Firebase Security Rules pada tingkat server.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF8F3] border border-[#E5DEC9] text-xs space-y-1.5">
                <div>
                  <span className="text-[#5C6F67]">Email Aktif: </span>
                  <strong className="text-[#063B2C]">{currentUser?.email}</strong>
                </div>
                <div>
                  <span className="text-[#5C6F67]">Firebase UID: </span>
                  <code className="text-[#063B2C]">{currentUser?.uid}</code>
                </div>
                <div>
                  <span className="text-[#5C6F67]">Status Verifikasi Email: </span>
                  <strong className="text-emerald-700">
                    {currentUser?.emailVerified ? 'Terverifikasi' : 'Belum Terverifikasi'}
                  </strong>
                </div>
              </div>

              {isBootstrappedAdmin && (
                <form onSubmit={handleGrantAdmin} className="space-y-3 pt-4 border-t border-[#E5DEC9]">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9E7F43]">
                    Daftarkan UID Admin Tambahan (Misal: Akun adminfarida)
                  </h3>
                  <input
                    type="text"
                    required
                    placeholder="Firebase Auth UID"
                    value={newAdminUid}
                    onChange={(e) => setNewAdminUid(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Email akun (misal: adminfarida@faridatourtravel.com)"
                    value={newAdminEmail}
                    onChange={(e) => setNewAdminEmail(e.target.value)}
                    className="w-full px-3.5 py-2 text-xs bg-[#FAF8F3] rounded-xl border border-[#E5DEC9]"
                  />
                  <button
                    type="submit"
                    disabled={busy}
                    className="px-5 py-2.5 bg-[#064E3B] text-white text-xs font-bold rounded-full hover:brightness-110"
                  >
                    Tambahkan Admin CMS
                  </button>
                </form>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
