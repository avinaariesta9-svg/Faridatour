import React, { useState } from 'react';
import {
  ArrowLeft,
  Building2,
  Car,
  Image as ImageIcon,
  MessageCircle,
  X,
  ZoomIn,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { CmsMediaItem } from '../../data/defaultCmsContent';
import { BookingHotelTaxiCard } from '../BookingHotelTaxiCard';

interface HotelTransportasiPageProps {
  onBackHome: () => void;
}

type CategoryFilter = 'Semua' | 'Hotel' | 'Transportasi';

export const HotelTransportasiPage: React.FC<HotelTransportasiPageProps> = ({
  onBackHome,
}) => {
  const { siteConfig, hotelMedia, transportasiMedia } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('Semua');
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);

  const waUrlDefault = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya mengenai dokumentasi hotel dan transportasi perjalanan.`
  )}`;

  const combinedPhotos: CmsMediaItem[] = [...hotelMedia, ...transportasiMedia];
  const filteredPhotos: CmsMediaItem[] =
    selectedCategory === 'Semua'
      ? combinedPhotos
      : selectedCategory === 'Hotel'
      ? hotelMedia
      : transportasiMedia;

  const activePhoto =
    activePhotoIndex !== null && filteredPhotos[activePhotoIndex]
      ? filteredPhotos[activePhotoIndex]
      : null;

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null || filteredPhotos.length === 0) return;
    setActivePhotoIndex(
      (activePhotoIndex - 1 + filteredPhotos.length) % filteredPhotos.length
    );
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activePhotoIndex === null || filteredPhotos.length === 0) return;
    setActivePhotoIndex((activePhotoIndex + 1) % filteredPhotos.length);
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F3] min-h-screen text-[#14221D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs">
          <div className="flex items-center gap-2 text-[#5C6F67]">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#064E3B] font-medium transition-colors"
            >
              Beranda
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-semibold">{siteConfig.fasilitasTitle}</span>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-semibold text-[#064E3B] hover:text-[#9E7F43] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        {/* Page Editorial Header */}
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] mb-3 font-sans">
            <ImageIcon className="w-4 h-4 text-[#065F46]" />
            <span>Dokumentasi Fasilitas</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#063B2C] mb-4 leading-tight">
            {siteConfig.fasilitasTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#44564F] leading-relaxed font-light">
            {siteConfig.fasilitasDesc}
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
          {(['Semua', 'Hotel', 'Transportasi'] as const).map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => {
                  setSelectedCategory(cat);
                  setActivePhotoIndex(null);
                }}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold transition-all border ${
                  isActive
                    ? 'bg-[#064E3B] text-white border-[#C8A96A]/60 shadow-sm'
                    : 'bg-white text-[#44564F] border-[#E5DEC9] hover:border-[#C8A96A]/60 hover:text-[#063B2C]'
                }`}
              >
                {cat === 'Hotel' && <Building2 className="w-3.5 h-3.5" />}
                {cat === 'Transportasi' && <Car className="w-3.5 h-3.5" />}
                <span>{cat === 'Semua' ? 'Semua Dokumentasi' : cat}</span>
              </button>
            );
          })}
        </div>

        {/* Gallery Grid when client photos exist, or Authentic Non-Stock Empty Frames */}
        {filteredPhotos.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 mb-16">
            {filteredPhotos.map((photo, index) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setActivePhotoIndex(index)}
                className="bg-white rounded-3xl overflow-hidden border border-[#C8A96A]/45 shadow-2xs hover:shadow-lg transition-all text-left group focus:outline-none focus:ring-2 focus:ring-[#065F46]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#04281E]">
                  <img
                    src={photo.imageUrl}
                    alt={photo.alt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/75 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/35 backdrop-blur-xs border border-[#DFC793]/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-4 h-4 text-[#DFC793]" />
                  </div>
                  <span className="absolute bottom-3.5 left-5 text-[11px] uppercase tracking-[0.18em] text-[#DFC793] font-semibold">
                    {photo.section === 'hotel' ? 'Hotel' : 'Transportasi'}
                  </span>
                </div>

                <div className="p-5">
                  {photo.locationOrLabel && (
                    <span className="text-[11px] font-semibold text-[#9E7F43] block mb-1">
                      {photo.locationOrLabel}
                    </span>
                  )}
                  <p className="text-sm font-semibold text-[#063B2C] leading-snug">
                    {photo.title}
                  </p>
                </div>
              </button>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 mb-16">
            {(selectedCategory === 'Semua' || selectedCategory === 'Hotel') && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-dashed border-[#C8A96A]/70 shadow-2xs flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF8F3] border border-[#C8A96A]/45 text-[#064E3B] flex items-center justify-center mb-5">
                  <Building2 className="w-7 h-7 text-[#9E7F43]" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E7F43] mb-2">
                  Dokumentasi Hotel
                </span>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mb-3">
                  Foto Asli Hotel Dari Klien
                </h2>
                <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed font-light max-w-md">
                  Dokumentasi akomodasi hotel sedang dalam pembaruan. Demi menjaga keaslian informasi,
                  halaman ini tidak menggunakan foto stok maupun mengarang nama dan fasilitas hotel.
                </p>
              </div>
            )}

            {(selectedCategory === 'Semua' || selectedCategory === 'Transportasi') && (
              <div className="bg-white rounded-3xl p-8 sm:p-10 border border-dashed border-[#C8A96A]/70 shadow-2xs flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#FAF8F3] border border-[#C8A96A]/45 text-[#064E3B] flex items-center justify-center mb-5">
                  <Car className="w-7 h-7 text-[#9E7F43]" />
                </div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E7F43] mb-2">
                  Dokumentasi Transportasi
                </span>
                <h2 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mb-3">
                  Foto Asli Mobil Travel Dari Klien
                </h2>
                <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed font-light max-w-md">
                  Dokumentasi kendaraan travel sedang dalam pembaruan. Halaman ini tidak menampilkan foto
                  stok atau mengarang tipe serta spesifikasi kendaraan.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Booking Hotel & Taxi Makkah - Madinah (H. Ashraf B) */}
        <div className="mb-10">
          <BookingHotelTaxiCard />
        </div>

        {/* Authentic Information Note & WhatsApp CTA */}
        <div className="bg-gradient-to-br from-[#063B2C] to-[#04281E] text-white rounded-3xl p-7 sm:p-10 border border-[#C8A96A]/45 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC793]">
              <ShieldCheck className="w-4 h-4" />
              <span>Komitmen Informasi Transparan</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold">
              Butuh Informasi Fasilitas Keberangkatan Resmi?
            </h3>
            <p className="text-xs sm:text-sm text-[#D4DFDA] font-light leading-relaxed">
              Detail hotel Makkah–Madinah dan armada transportasi mengikuti brosur resmi travel
              berizin Kementerian Agama RI pada jadwal keberangkatan yang Anda pilih.
            </p>
          </div>

          <a
            href={waUrlDefault}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-110 text-white border border-[#C8A96A]/50 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm whitespace-nowrap shrink-0"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC793]" />
            <span>Tanya via WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-xs"
          onClick={() => setActivePhotoIndex(null)}
        >
          <div
            className="bg-[#04281E] rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhotoIndex(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/55 text-white hover:text-[#DFC793] rounded-full transition-colors"
              aria-label="Tutup pratinjau foto"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#04281E] relative flex items-center justify-center">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.alt}
                className="w-full h-full object-contain"
              />

              {filteredPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/50 text-white hover:text-[#DFC793] transition-colors"
                    aria-label="Foto sebelumnya"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/50 text-white hover:text-[#DFC793] transition-colors"
                    aria-label="Foto berikutnya"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-[#063B2C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C8A96A]/30">
              <div>
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#DFC793] font-semibold block">
                  {activePhoto.section === 'hotel' ? 'Hotel' : 'Transportasi'}
                  {activePhoto.locationOrLabel ? ` · ${activePhoto.locationOrLabel}` : ''}
                </span>
                <p className="font-serif-luxury text-lg sm:text-xl font-bold">
                  {activePhoto.title}
                </p>
              </div>
              <a
                href={waUrlDefault}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#059669] to-[#10B981] text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                <span>Konsultasi via WA</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
