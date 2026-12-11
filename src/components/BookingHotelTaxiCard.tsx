import React, { useRef, useState } from 'react';
import {
  Building2,
  Car,
  CheckCircle2,
  MessageCircle,
  UserCheck,
  Phone,
  ChevronLeft,
  ChevronRight,
  Images,
  ZoomIn,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';

interface BookingHotelTaxiCardProps {
  compact?: boolean;
}

export const BookingHotelTaxiCard: React.FC<BookingHotelTaxiCardProps> = ({
  compact = false,
}) => {
  const { siteConfig, hotelTaxiSliderMedia } = useCms();
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const waHref = `https://wa.me/${siteConfig.hotelTaxiWhatsappNumber}`;
  const servicePoints = (siteConfig.hotelTaxiServices || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const slides = hotelTaxiSliderMedia;

  const scrollToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container || slides.length === 0) return;
    const bounded = Math.max(0, Math.min(slides.length - 1, index));
    const targetCard = container.children[bounded] as HTMLElement | undefined;
    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
    setActiveSlideIndex(bounded);
  };

  const handleTrackScroll = () => {
    const container = sliderRef.current;
    if (!container || slides.length === 0) return;
    const children = Array.from(container.children) as HTMLElement[];
    const currentLeft = container.scrollLeft;
    let closestIdx = 0;
    let minDist = Infinity;
    children.forEach((child, idx) => {
      const dist = Math.abs(child.offsetLeft - container.offsetLeft - currentLeft);
      if (dist < minDist) {
        minDist = dist;
        closestIdx = idx;
      }
    });
    setActiveSlideIndex(closestIdx);
  };

  if (compact) {
    return (
      <div className="bg-gradient-to-br from-[#063B2C] to-[#04281E] text-white rounded-3xl p-7 sm:p-8 border border-[#C8A96A]/45 shadow-md space-y-5">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC793] mb-1.5">
            <Building2 className="w-3.5 h-3.5" />
            <span>Makkah &amp; Madinah</span>
          </div>
          <h4 className="font-serif-luxury text-xl sm:text-2xl font-bold text-white leading-snug">
            {siteConfig.hotelTaxiTitle}
          </h4>
        </div>

        <div className="bg-[#04281E]/75 rounded-2xl p-4 border border-[#C8A96A]/30 space-y-2 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#C2D1CA] flex items-center gap-1.5">
              <UserCheck className="w-3.5 h-3.5 text-[#DFC793]" />
              <span>Contact Person</span>
            </span>
            <strong className="text-white">{siteConfig.hotelTaxiContactName}</strong>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[#C2D1CA] flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-[#DFC793]" />
              <span>WhatsApp</span>
            </span>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#DFC793] hover:underline tabular-nums"
            >
              {siteConfig.hotelTaxiWhatsappDisplay}
            </a>
          </div>
        </div>

        <div className="space-y-2 text-xs text-[#E4ECE8]">
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFC793] block">
            Melayani:
          </span>
          {servicePoints.map((pt, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
              <span>{pt}</span>
            </div>
          ))}
        </div>

        <p className="text-[11px] text-[#D4DFDA] leading-relaxed font-light">
          {siteConfig.hotelTaxiNote}
        </p>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-110 text-white border border-[#C8A96A]/50 font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-sm"
        >
          <MessageCircle className="w-4 h-4 text-[#DFC793]" />
          <span>CHAT WHATSAPP SEKARANG</span>
        </a>
      </div>
    );
  }

  const activeLightbox =
    lightboxIndex !== null && slides[lightboxIndex] ? slides[lightboxIndex] : null;

  return (
    <>
      <div className="bg-gradient-to-br from-[#063B2C] via-[#053527] to-[#04281E] text-white rounded-3xl p-6 sm:p-11 border border-[#C8A96A]/50 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Details */}
          <div className="lg:col-span-7 space-y-5">
            <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC793]">
              <Building2 className="w-4 h-4" />
              <Car className="w-4 h-4" />
              <span>Layanan Tanah Suci · Makkah – Madinah</span>
            </div>

            <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white leading-tight">
              {siteConfig.hotelTaxiTitle}
            </h3>

            <div className="flex flex-wrap gap-3 pt-1">
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#04281E]/80 border border-[#C8A96A]/35 text-xs">
                <UserCheck className="w-4 h-4 text-[#DFC793] shrink-0" />
                <div>
                  <span className="text-[#C2D1CA] block text-[10px] uppercase tracking-wider">
                    Contact Person
                  </span>
                  <strong className="text-white text-sm">{siteConfig.hotelTaxiContactName}</strong>
                </div>
              </div>

              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-2xl bg-[#04281E]/80 hover:bg-[#04281E] border border-[#C8A96A]/35 text-xs transition-colors"
              >
                <Phone className="w-4 h-4 text-[#DFC793] shrink-0" />
                <div>
                  <span className="text-[#C2D1CA] block text-[10px] uppercase tracking-wider">
                    WhatsApp
                  </span>
                  <strong className="text-[#DFC793] text-sm tabular-nums">
                    {siteConfig.hotelTaxiWhatsappDisplay}
                  </strong>
                </div>
              </a>
            </div>

            <div className="pt-2">
              <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFC793] block mb-3">
                Melayani:
              </span>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-[#FAF8F3]/95">
                {servicePoints.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Consultation & Direct WhatsApp Box */}
          <div className="lg:col-span-5 bg-[#FAF8F3] text-[#14221D] rounded-2xl p-6 sm:p-8 border border-[#C8A96A]/55 shadow-md space-y-5">
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E7F43] block mb-1.5">
                Konsultasi dan Pemesanan
              </span>
              <p className="text-xs sm:text-sm text-[#394A43] leading-relaxed">
                {siteConfig.hotelTaxiNote}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-white border border-[#E5DEC9] text-xs flex items-center justify-between gap-3">
              <span className="text-[#5C6F67] font-medium">{siteConfig.hotelTaxiContactName}</span>
              <span className="font-bold text-[#063B2C] tabular-nums">
                {siteConfig.hotelTaxiWhatsappDisplay}
              </span>
            </div>

            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 active:scale-99 text-white border border-[#C8A96A]/50 font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>CHAT WHATSAPP SEKARANG</span>
            </a>
          </div>
        </div>

        {/* Premium Horizontal Swipeable Slider (Real Admin-Uploaded Photos) */}
        <div className="mt-9 pt-8 border-t border-[#C8A96A]/35">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC793]">
                <Images className="w-4 h-4" />
                <span>Galeri Slider Layanan Hotel &amp; Taxi</span>
              </div>
              <p className="text-xs text-[#D4DFDA] mt-1 font-light">
                {slides.length > 0
                  ? 'Geser ke kanan atau kiri pada layar HP untuk melihat foto dokumentasi asli.'
                  : 'Dokumentasi foto asli hotel dan transportasi jamaah di Tanah Suci.'}
              </p>
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlideIndex - 1)}
                  disabled={activeSlideIndex <= 0}
                  aria-label="Geser foto sebelumnya"
                  className="w-9 h-9 rounded-full bg-[#04281E] border border-[#C8A96A]/60 text-[#DFC793] flex items-center justify-center hover:bg-[#064E3B] disabled:opacity-40 transition-all"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlideIndex + 1)}
                  disabled={activeSlideIndex >= slides.length - 1}
                  aria-label="Geser foto berikutnya"
                  className="w-9 h-9 rounded-full bg-[#04281E] border border-[#C8A96A]/60 text-[#DFC793] flex items-center justify-center hover:bg-[#064E3B] disabled:opacity-40 transition-all"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {slides.length > 0 ? (
            <>
              <div
                ref={sliderRef}
                onScroll={handleTrackScroll}
                className="flex gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {slides.map((slide, idx) => (
                  <button
                    key={slide.id}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className="shrink-0 w-[85%] sm:w-[48%] lg:w-[calc(33.333%-0.68rem)] snap-start bg-[#04281E]/95 rounded-2xl overflow-hidden border border-[#C8A96A]/45 hover:border-[#DFC793] transition-all text-left group shadow-sm focus:outline-none focus:ring-2 focus:ring-[#DFC793]"
                  >
                    <div className="aspect-[16/10] w-full overflow-hidden relative bg-[#031F17]">
                      <img
                        src={slide.imageUrl}
                        alt={slide.alt || slide.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                        decoding="async"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/85 via-transparent to-transparent" />
                      {slide.locationOrLabel && (
                        <span className="absolute bottom-2.5 left-3.5 px-2.5 py-1 rounded-full bg-[#04281E]/85 border border-[#C8A96A]/55 text-[10px] font-bold uppercase tracking-wider text-[#DFC793]">
                          {slide.locationOrLabel}
                        </span>
                      )}
                      <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/45 border border-[#DFC793]/45 text-[#DFC793] flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                        <ZoomIn className="w-4 h-4" />
                      </div>
                    </div>

                    <div className="p-4 space-y-1.5">
                      <h4 className="font-serif-luxury text-base sm:text-lg font-bold text-white leading-snug line-clamp-1">
                        {slide.title}
                      </h4>
                      {slide.description && (
                        <p className="text-xs text-[#D4DFDA] leading-relaxed line-clamp-2 font-light">
                          {slide.description}
                        </p>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              {slides.length > 1 && (
                <div className="flex items-center justify-center gap-1.5 mt-4">
                  {slides.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => scrollToSlide(idx)}
                      aria-label={`Lihat foto ${idx + 1}`}
                      className={`h-2 rounded-full transition-all ${
                        activeSlideIndex === idx
                          ? 'w-6 bg-[#DFC793]'
                          : 'w-2 bg-white/30 hover:bg-white/55'
                      }`}
                    />
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#C8A96A]/55 bg-[#04281E]/60 p-6 sm:p-8 text-center space-y-2">
              <div className="inline-flex items-center justify-center gap-2 w-12 h-12 rounded-2xl bg-[#063B2C] border border-[#C8A96A]/45 text-[#DFC793] mx-auto mb-1">
                <Building2 className="w-5 h-5" />
                <Car className="w-5 h-5" />
              </div>
              <p className="font-serif-luxury text-lg font-bold text-white">
                Foto Slider Hotel &amp; Taxi Asli
              </p>
              <p className="text-xs text-[#D4DFDA] max-w-lg mx-auto leading-relaxed font-light">
                Belum ada foto slider yang diunggah. Admin dapat mengunggah, memberi judul serta deskripsi, dan mengatur urutan foto asli melalui tombol <strong className="text-[#DFC793]">ADMIN</strong> di pojok kanan atas.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Slide Preview */}
      {activeLightbox && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="bg-[#04281E] rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/55"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/55 text-white hover:text-[#DFC793] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#031F17] relative flex items-center justify-center">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.alt || activeLightbox.title}
                className="w-full h-full object-contain"
              />

              {slides.length > 1 && lightboxIndex !== null && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIndex((lightboxIndex - 1 + slides.length) % slides.length)
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 text-white hover:text-[#DFC793]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex((lightboxIndex + 1) % slides.length)}
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/55 text-white hover:text-[#DFC793]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-[#063B2C] text-white border-t border-[#C8A96A]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                {activeLightbox.locationOrLabel && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#DFC793] font-semibold block">
                    {activeLightbox.locationOrLabel}
                  </span>
                )}
                <h4 className="font-serif-luxury text-xl font-bold text-white">
                  {activeLightbox.title}
                </h4>
                {activeLightbox.description && (
                  <p className="text-xs sm:text-sm text-[#D4DFDA] font-light leading-relaxed">
                    {activeLightbox.description}
                  </p>
                )}
              </div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#059669] to-[#10B981] text-white border border-[#C8A96A]/50 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
