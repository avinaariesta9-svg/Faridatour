import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ZoomIn, X, MessageCircle } from 'lucide-react';
import kabahImg from '../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import heroHotelMakkahImg from '../assets/images/hero_hotel_makkah.jpg';
import heroHotelMadinahImg from '../assets/images/hero_hotel_madinah.jpg';
import heroArmadaTaxiImg from '../assets/images/hero_armada_taxi.jpg';
import { useCms } from '../context/CmsContext';
import { SectionId } from '../types';

interface HeroSliderBannerProps {
  onNavigate?: (id: SectionId) => void;
}

export const HeroSliderBanner: React.FC<HeroSliderBannerProps> = ({ onNavigate }) => {
  const { baitullahMedia, siteConfig } = useCms();
  const galleryTrackRef = useRef<HTMLDivElement | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const categoryCards = [
    {
      id: 'cat-paket-umroh',
      title: 'Paket Umroh',
      subtitle: 'Reguler, Keluarga & Haji Khusus',
      imageUrl: kabahImg,
      alt: "Paket Umroh dan Haji di Masjidil Haram Ka'bah",
      targetElementId: 'layanan-unggulan',
    },
    {
      id: 'cat-hotel-makkah',
      title: 'Hotel Makkah',
      subtitle: 'Akomodasi Dekat Masjidil Haram',
      imageUrl: heroHotelMakkahImg,
      alt: 'Hotel Makkah dengan pemandangan Masjidil Haram',
      targetElementId: 'booking-tanah-suci',
    },
    {
      id: 'cat-hotel-madinah',
      title: 'Hotel Madinah',
      subtitle: 'Nyaman Dekat Masjid Nabawi',
      imageUrl: heroHotelMadinahImg,
      alt: 'Hotel Madinah dekat pelataran Masjid Nabawi',
      targetElementId: 'booking-tanah-suci',
    },
    {
      id: 'cat-taxi-transportasi',
      title: 'Taxi & Transportasi',
      subtitle: 'Armada Bandara, Antarkota & Ziarah',
      imageUrl: heroArmadaTaxiImg,
      alt: 'Armada taxi dan transportasi jamaah umroh',
      targetElementId: 'booking-tanah-suci',
    },
  ];

  const handleCategoryClick = (targetElementId: string) => {
    const el = document.getElementById(targetElementId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }
    onNavigate?.('layanan');
  };

  const scrollGalleryTo = (targetIdx: number) => {
    const container = galleryTrackRef.current;
    if (!container || baitullahMedia.length === 0) return;
    const bounded = ((targetIdx % baitullahMedia.length) + baitullahMedia.length) % baitullahMedia.length;
    setActiveSlideIndex(bounded);
    const child = container.children[bounded] as HTMLElement | undefined;
    if (child) {
      container.scrollTo({
        left: child.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
  };

  const handleTrackScroll = () => {
    const container = galleryTrackRef.current;
    if (!container || baitullahMedia.length === 0) return;
    const currentLeft = container.scrollLeft;
    let closestIdx = 0;
    let minDiff = Infinity;
    Array.from(container.children).forEach((el, idx) => {
      const htmlEl = el as HTMLElement;
      const diff = Math.abs(htmlEl.offsetLeft - container.offsetLeft - currentLeft);
      if (diff < minDiff) {
        minDiff = diff;
        closestIdx = idx;
      }
    });
    setActiveSlideIndex(closestIdx);
  };

  const activeLightbox =
    lightboxIndex !== null && baitullahMedia[lightboxIndex]
      ? baitullahMedia[lightboxIndex]
      : null;

  return (
    <div>
      {/* 2. KATEGORI LAYANAN (4 Foto Lingkaran) */}
      <section
        id="layanan"
        className="py-20 sm:py-24 bg-white border-b border-[#E5E5E5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7F43] block mb-2">
              Kategori Layanan
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#0D0D0D] font-bold leading-tight text-balance">
              Pilihan Layanan Ibadah &amp; Akomodasi
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] mt-3 leading-relaxed font-light">
              Akses informasi paket Umroh, hotel pilihan di Makkah &amp; Madinah, serta layanan taxi dan transportasi Tanah Suci.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {categoryCards.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategoryClick(cat.targetElementId)}
                className="group flex flex-col items-center text-center focus:outline-none"
              >
                <div className="w-36 h-36 sm:w-44 sm:h-44 lg:w-48 lg:h-48 rounded-full p-1.5 bg-[#F7F7F5] border border-[#C8A96A]/70 group-hover:border-[#0D0D0D] shadow-xs group-hover:shadow-md transition-all duration-500 mb-5">
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#111111]">
                    <img
                      src={cat.imageUrl}
                      alt={cat.alt}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                      loading="eager"
                      decoding="async"
                    />
                  </div>
                </div>
                <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#0D0D0D] group-hover:text-[#9E7F43] transition-colors leading-snug">
                  {cat.title}
                </h3>
                <p className="text-xs text-[#666666] mt-1 font-light max-w-[200px] leading-relaxed">
                  {cat.subtitle}
                </p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 3. BANNER UTAMA (Banner Hitam Minimalis Premium) */}
      <section className="py-16 sm:py-24 bg-[#0D0D0D] text-white border-y border-[#C8A96A]/45">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="w-12 h-px bg-[#C8A96A] mx-auto mb-5" />
          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white leading-tight text-balance">
            Perjalanan Nyaman, Ibadah Tenang
          </h2>
          <p className="text-xs sm:text-base text-white/75 mt-4 max-w-xl mx-auto font-light leading-relaxed">
            Pendampingan informasi resmi yang transparan bersama {siteConfig.ownerName} serta mitra layanan hotel dan transportasi terpercaya di Tanah Suci.
          </p>
          <div className="w-12 h-px bg-[#C8A96A] mx-auto mt-6" />
        </div>
      </section>

      {/* 4. GALERI FOTO (5 Foto dalam Satu Baris Horizontal, Bisa Digeser Kanan & Kiri) */}
      <section
        id="galeri"
        className="py-20 sm:py-24 bg-[#F7F7F5] border-b border-[#E5E5E5]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7F43] block mb-2">
                Galeri Foto
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#0D0D0D] leading-tight">
                {siteConfig.galeriHeading}
              </h2>
              <p className="text-xs sm:text-sm text-[#555555] mt-2 font-light max-w-2xl leading-relaxed">
                Hotel, Masjidil Haram, Masjid Nabawi, bus eksekutif, dan armada taxi jamaah.
              </p>
            </div>

            {baitullahMedia.length > 1 && (
              <div className="flex items-center gap-2 shrink-0 self-end sm:self-auto">
                <button
                  type="button"
                  onClick={() => scrollGalleryTo(activeSlideIndex - 1)}
                  aria-label="Geser galeri ke kiri"
                  className="w-10 h-10 rounded-full bg-white border border-[#C8A96A]/70 text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#DFC793] flex items-center justify-center transition-all shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGalleryTo(activeSlideIndex + 1)}
                  aria-label="Geser galeri ke kanan"
                  className="w-10 h-10 rounded-full bg-white border border-[#C8A96A]/70 text-[#0D0D0D] hover:bg-[#0D0D0D] hover:text-[#DFC793] flex items-center justify-center transition-all shadow-2xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 5 Photos in ONE Horizontal Swipeable Row */}
          <div
            ref={galleryTrackRef}
            onScroll={handleTrackScroll}
            className="flex gap-3 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {baitullahMedia.map((photo, idx) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => {
                  setActiveSlideIndex(idx);
                  setLightboxIndex(idx);
                }}
                aria-label={`Perbesar foto ${photo.title}`}
                className="shrink-0 w-[68%] sm:w-[calc((100%-32px)/3)] lg:w-[calc((100%-64px)/5)] snap-start bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] hover:border-[#C8A96A] shadow-2xs hover:shadow-md transition-all group text-left flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#111111]">
                  <img
                    src={photo.imageUrl}
                    alt={photo.alt || photo.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="eager"
                    decoding="async"
                  />
                  <div className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/70 border border-[#C8A96A]/65 text-[#DFC793] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="p-3.5 sm:p-4">
                  {photo.locationOrLabel && (
                    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E7F43] block mb-1 truncate">
                      {photo.locationOrLabel}
                    </span>
                  )}
                  <h3 className="font-serif-luxury text-sm sm:text-base font-bold text-[#0D0D0D] leading-snug line-clamp-2">
                    {photo.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {baitullahMedia.length > 1 && (
            <div className="flex items-center justify-center gap-2 mt-5 lg:hidden">
              {baitullahMedia.map((photo, idx) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => scrollGalleryTo(idx)}
                  aria-label={`Pilih foto ${idx + 1}: ${photo.title}`}
                  className={`h-2 rounded-full transition-all ${
                    activeSlideIndex === idx
                      ? 'w-7 bg-[#0D0D0D]'
                      : 'w-2 bg-[#C8A96A]/55 hover:bg-[#9E7F43]'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Enlarged Photo Lightbox */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/65"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup pratinjau"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/75 text-white hover:text-[#DFC793] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#0D0D0D] relative flex items-center justify-center">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.alt || activeLightbox.title}
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />

              {baitullahMedia.length > 1 && lightboxIndex !== null && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex(
                        (lightboxIndex - 1 + baitullahMedia.length) % baitullahMedia.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-[#C8A96A]/55 text-white hover:text-[#DFC793]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex + 1) % baitullahMedia.length)
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/75 border border-[#C8A96A]/55 text-white hover:text-[#DFC793]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white text-[#111111] border-t border-[#E5E5E5] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                {activeLightbox.locationOrLabel && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E7F43] font-semibold block">
                    {activeLightbox.locationOrLabel}
                  </span>
                )}
                <h3 className="font-serif-luxury text-xl font-bold text-[#0D0D0D]">
                  {activeLightbox.title}
                </h3>
                {activeLightbox.description && (
                  <p className="text-xs sm:text-sm text-[#555555] font-light mt-1">
                    {activeLightbox.description}
                  </p>
                )}
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                <span>Tanya via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
