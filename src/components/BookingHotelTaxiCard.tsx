import React, { useRef, useState } from 'react';
import {
  Building2,
  Car,
  CheckCircle2,
  MessageCircle,
  UserCheck,
  ChevronLeft,
  ChevronRight,
  ZoomIn,
  X,
} from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { CmsMediaItem } from '../data/defaultCmsContent';

interface MediaCategorySliderProps {
  title: string;
  subtitle?: string;
  icon: React.ReactNode;
  items: CmsMediaItem[];
  emptyText: string;
  onSelectSlide: (itemIndex: number) => void;
}

const MediaCategorySlider: React.FC<MediaCategorySliderProps> = ({
  title,
  subtitle,
  icon,
  items,
  emptyText,
  onSelectSlide,
}) => {
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const scrollToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container || items.length === 0) return;
    const bounded = Math.max(0, Math.min(items.length - 1, index));
    const targetCard = container.children[bounded] as HTMLElement | undefined;
    if (targetCard) {
      container.scrollTo({
        left: targetCard.offsetLeft - container.offsetLeft,
        behavior: 'smooth',
      });
    }
    setActiveIndex(bounded);
  };

  const handleTrackScroll = () => {
    const container = sliderRef.current;
    if (!container || items.length === 0) return;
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
    setActiveIndex(closestIdx);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC793]">
            {icon}
            <span>{title}</span>
          </div>
          {subtitle && (
            <p className="text-xs text-[#D4DFDA] mt-1 font-light">{subtitle}</p>
          )}
        </div>

        {items.length > 1 && (
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex <= 0}
              aria-label={`Foto ${title} sebelumnya`}
              className="w-9 h-9 rounded-full bg-[#181816] border border-[#C8A96A]/60 text-[#DFC793] flex items-center justify-center hover:bg-[#262520] disabled:opacity-40 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex >= items.length - 1}
              aria-label={`Foto ${title} berikutnya`}
              className="w-9 h-9 rounded-full bg-[#181816] border border-[#C8A96A]/60 text-[#DFC793] flex items-center justify-center hover:bg-[#262520] disabled:opacity-40 transition-all"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>

      {items.length > 0 ? (
        <>
          <div
            ref={sliderRef}
            onScroll={handleTrackScroll}
            className="flex gap-2.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {items.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => onSelectSlide(idx)}
                className="shrink-0 w-[calc((100%-20px)/3)] min-w-[104px] sm:w-[calc((100%-32px)/3)] snap-start bg-[#161614] rounded-2xl overflow-hidden border border-[#C8A96A]/45 hover:border-[#DFC793] transition-all text-left group shadow-sm focus:outline-none focus:ring-2 focus:ring-[#DFC793]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#181816]">
                  <img
                    src={slide.imageUrl}
                    alt={slide.alt || slide.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E0E0E]/85 via-transparent to-transparent" />
                  {slide.locationOrLabel && (
                    <span className="hidden sm:inline-block absolute bottom-2.5 left-3 px-2.5 py-0.5 rounded-full bg-[#0E0E0E]/85 border border-[#C8A96A]/55 text-[10px] font-bold uppercase tracking-wider text-[#DFC793] max-w-[85%] truncate">
                      {slide.locationOrLabel}
                    </span>
                  )}
                  <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/50 border border-[#DFC793]/45 text-[#DFC793] flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </div>
                </div>

                <div className="p-2.5 sm:p-4 space-y-1">
                  <h4 className="font-serif-luxury text-xs sm:text-base lg:text-lg font-bold text-white leading-snug line-clamp-1">
                    {slide.title}
                  </h4>
                  {slide.description && (
                    <p className="hidden sm:line-clamp-2 text-xs text-[#D4DFDA] leading-relaxed font-light">
                      {slide.description}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>

          {items.length > 3 && (
            <div className="flex items-center justify-center gap-1.5 pt-1">
              {items.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Lihat foto ${idx + 1}: ${s.title}`}
                  className={`h-1.5 sm:h-2 rounded-full transition-all ${
                    activeIndex === idx
                      ? 'w-5 sm:w-6 bg-[#DFC793]'
                      : 'w-1.5 sm:w-2 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>
          )}
        </>
      ) : (
        <div className="rounded-2xl border border-dashed border-[#C8A96A]/50 bg-[#161616] p-6 text-center text-xs text-[#CCCCCC]">
          {emptyText}
        </div>
      )}
    </div>
  );
};

export const BookingHotelTaxiCard: React.FC = () => {
  const { siteConfig, hotelTaxiSliderMedia, hotelMedia, transportasiMedia } = useCms();
  const [lightboxState, setLightboxState] = useState<{
    items: CmsMediaItem[];
    index: number;
  } | null>(null);

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const waHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin booking Hotel / Taxi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;
  const servicePoints = (siteConfig.hotelTaxiServices || '')
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  const hotelSlides = hotelMedia;
  const taxiSlides = [...transportasiMedia, ...hotelTaxiSliderMedia];

  const activeLightbox =
    lightboxState && lightboxState.items[lightboxState.index]
      ? lightboxState.items[lightboxState.index]
      : null;

  return (
    <>
      <div className="bg-gradient-to-br from-[#141414] via-[#101010] to-[#0A0A0A] text-white rounded-3xl p-6 sm:p-11 border border-[#C8A96A]/50 shadow-lg">
        <div className="space-y-5">
          <div className="inline-flex items-center gap-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#DFC793]">
            <Building2 className="w-4 h-4" />
            <Car className="w-4 h-4" />
            <span>Layanan Tanah Suci · Makkah – Madinah</span>
          </div>

          <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-white leading-tight">
            {siteConfig.hotelTaxiTitle}
          </h3>

          <div className="pt-1">
            <span className="text-xs font-bold uppercase tracking-[0.18em] text-[#DFC793] block mb-3">
              Melayani:
            </span>
            <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-2.5 text-xs sm:text-sm text-white/90">
              {servicePoints.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#DFC793] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-9 pt-8 border-t border-[#C8A96A]/35 space-y-9">
          <div id="galeri-hotel" className="scroll-mt-24">
            <MediaCategorySlider
              title="HOTEL MAKKAH & MADINAH"
              icon={<Building2 className="w-4 h-4" />}
              items={hotelSlides}
              emptyText="Dokumentasi hotel sedang diperbarui."
              onSelectSlide={(index) => setLightboxState({ items: hotelSlides, index })}
            />
          </div>

          <div id="galeri-taxi" className="scroll-mt-24 pt-6 border-t border-[#C8A96A]/20">
            <MediaCategorySlider
              title="TAXI & TRANSPORTASI"
              icon={<Car className="w-4 h-4" />}
              items={taxiSlides}
              emptyText="Dokumentasi armada transportasi sedang diperbarui."
              onSelectSlide={(index) => setLightboxState({ items: taxiSlides, index })}
            />
          </div>

          {/* Dedicated H ASHRAF B Profile Card Below Taxi Slider */}
          <div id="booking-kontak" className="scroll-mt-24 pt-6 border-t border-[#C8A96A]/30">
            <div className="bg-gradient-to-br from-[#0D0D0D] via-[#151515] to-[#0A0A0A] rounded-3xl p-5 sm:p-8 border border-[#C8A96A]/65 shadow-lg">
              <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-8">
                {/* Rectangular Rounded Photo Box */}
                <div className="w-48 sm:w-52 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#C8A96A]/75 bg-[#191919] shrink-0 shadow-md flex items-center justify-center relative">
                  {siteConfig.partnerProfileImageUrl ? (
                    <img
                      src={siteConfig.partnerProfileImageUrl}
                      alt={siteConfig.hotelTaxiContactName || 'H ASHRAF B'}
                      className="w-full h-full object-cover object-top"
                      loading="lazy"
                      decoding="async"
                    />
                  ) : (
                    <div className="flex flex-col items-center justify-center text-center p-5 space-y-3">
                      <div className="w-16 h-16 rounded-2xl bg-[#0D0D0D] border border-[#C8A96A]/75 flex items-center justify-center text-[#DFC793]">
                        <UserCheck className="w-8 h-8" />
                      </div>
                      <span className="font-serif-luxury text-lg font-bold tracking-wider text-white">
                        {siteConfig.hotelTaxiContactName || 'H ASHRAF B'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Partner Name, Description & Direct WhatsApp CTA */}
                <div className="flex-1 flex flex-col justify-center text-center sm:text-left space-y-4">
                  <div className="space-y-1.5">
                    <span className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em] text-[#DFC793]">
                      <Building2 className="w-3.5 h-3.5" />
                      <span>Profil Mitra Resmi</span>
                    </span>
                    <h4 className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-wide text-white">
                      {siteConfig.hotelTaxiContactName || 'H ASHRAF B'}
                    </h4>
                    <p className="text-sm sm:text-base text-[#E5E0D5] font-light leading-relaxed">
                      {siteConfig.hotelTaxiNote || 'Mitra Booking Hotel & Taxi Makkah – Madinah'}
                    </p>
                  </div>

                  <div className="pt-2 flex justify-center sm:justify-start">
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#C8A96A] to-[#A68546] hover:brightness-110 active:scale-99 text-[#0D0D0D] border border-[#DFC793] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md"
                    >
                      <MessageCircle className="w-4 h-4 text-[#0D0D0D]" />
                      <span>
                        WhatsApp {siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379'}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Enlarged Slide Preview */}
      {activeLightbox && lightboxState && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-xs"
          onClick={() => setLightboxState(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/55"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxState(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/70 text-white hover:text-[#DFC793] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#0D0D0D] relative flex items-center justify-center">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.alt || activeLightbox.title}
                className="w-full h-full object-contain"
              />

              {lightboxState.items.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index:
                                (prev.index - 1 + prev.items.length) % prev.items.length,
                            }
                          : null
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white hover:text-[#DFC793]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxState((prev) =>
                        prev
                          ? {
                              ...prev,
                              index: (prev.index + 1) % prev.items.length,
                            }
                          : null
                      )
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/70 text-white hover:text-[#DFC793]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white text-[#111111] border-t border-[#E5E5E5]">
              <div className="space-y-1">
                {activeLightbox.locationOrLabel && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E7F43] font-semibold block">
                    {activeLightbox.locationOrLabel}
                  </span>
                )}
                <h4 className="font-serif-luxury text-xl font-bold text-[#0D0D0D]">
                  {activeLightbox.title}
                </h4>
                {activeLightbox.description && (
                  <p className="text-xs sm:text-sm text-[#555555] font-light leading-relaxed">
                    {activeLightbox.description}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
