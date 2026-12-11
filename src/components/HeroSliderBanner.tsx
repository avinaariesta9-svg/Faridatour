import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Sparkles, ZoomIn, X, MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const HeroSliderBanner: React.FC = () => {
  const { heroSliderMedia, siteConfig } = useCms();
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const slides = heroSliderMedia;
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  useEffect(() => {
    if (activeIndex >= slides.length && slides.length > 0) {
      setActiveIndex(0);
    }
  }, [activeIndex, slides.length]);

  const goToSlide = (targetIndex: number) => {
    if (slides.length === 0) return;
    const next = ((targetIndex % slides.length) + slides.length) % slides.length;
    setActiveIndex(next);

    const container = sliderRef.current;
    if (!container) return;

    if (slides.length > 3) {
      // Scroll so target card stays cleanly inside the 3-card viewport window
      const maxStart = Math.max(0, slides.length - 3);
      const scrollCardIdx = Math.min(next, maxStart);
      const targetEl = container.children[scrollCardIdx] as HTMLElement | undefined;
      if (targetEl) {
        container.scrollTo({
          left: targetEl.offsetLeft - container.offsetLeft,
          behavior: 'smooth',
        });
      }
    }
  };

  useEffect(() => {
    if (slides.length <= 1 || isPaused || lightboxIndex !== null) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => {
        const next = (prev + 1) % slides.length;
        const container = sliderRef.current;
        if (container && slides.length > 3) {
          const maxStart = Math.max(0, slides.length - 3);
          const scrollCardIdx = next > maxStart ? (next === slides.length - 1 ? maxStart : 0) : next;
          const targetEl = container.children[scrollCardIdx] as HTMLElement | undefined;
          if (targetEl) {
            container.scrollTo({
              left: targetEl.offsetLeft - container.offsetLeft,
              behavior: 'smooth',
            });
          }
        }
        return next;
      });
    }, 4200);
    return () => window.clearInterval(timer);
  }, [slides.length, isPaused, lightboxIndex]);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const startX = touchStartX.current;
    const endX = e.changedTouches[0]?.clientX ?? null;
    if (startX !== null && endX !== null) {
      const dx = endX - startX;
      if (Math.abs(dx) > 30) {
        if (dx < 0) {
          goToSlide(activeIndex + 1);
        } else {
          goToSlide(activeIndex - 1);
        }
      }
    }
    touchStartX.current = null;
    window.setTimeout(() => setIsPaused(false), 2500);
  };

  if (slides.length === 0) return null;

  const cardWidthClass =
    slides.length === 1
      ? 'w-full max-w-md mx-auto'
      : slides.length === 2
      ? 'shrink-0 w-[calc((100%-6px)/2)] sm:w-[calc((100%-16px)/2)]'
      : 'shrink-0 w-[calc((100%-12px)/3)] sm:w-[calc((100%-32px)/3)]';

  const activeLightbox =
    lightboxIndex !== null && slides[lightboxIndex] ? slides[lightboxIndex] : null;

  return (
    <>
      <div
        className="relative z-20 pt-20 sm:pt-24 pb-5 sm:pb-7 bg-gradient-to-b from-[#031F17] via-[#04281E] to-[#053326] border-b border-[#C8A96A]/35"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
      >
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
          {/* Header Strip & Prev/Next Arrow Controls */}
          <div className="flex items-center justify-between gap-3 mb-3 sm:mb-4">
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.18em] text-[#DFC793]">
              <Sparkles className="w-3.5 h-3.5 text-[#DFC793] shrink-0" />
              <span className="truncate">Sorotan Akomodasi &amp; Armada Tanah Suci</span>
            </div>

            {slides.length > 1 && (
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex - 1)}
                  aria-label="Slide sebelumnya"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#063B2C] border border-[#C8A96A]/65 text-[#DFC793] hover:bg-[#059669] hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => goToSlide(activeIndex + 1)}
                  aria-label="Slide berikutnya"
                  className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#063B2C] border border-[#C8A96A]/65 text-[#DFC793] hover:bg-[#059669] hover:text-white flex items-center justify-center transition-all shadow-xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 3-Card Horizontal Swipeable Row (All 3 Visible Together on Mobile & Desktop) */}
          <div
            ref={sliderRef}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="flex gap-1.5 sm:gap-4 overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1"
          >
            {slides.map((slide, idx) => {
              const isFocused = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => {
                    setActiveIndex(idx);
                    setLightboxIndex(idx);
                  }}
                  className={`${cardWidthClass} snap-start relative rounded-xl sm:rounded-2xl overflow-hidden bg-[#031F17] text-left group transition-all duration-300 border ${
                    isFocused
                      ? 'border-[#DFC793] ring-1 ring-[#DFC793]/70 shadow-md'
                      : 'border-[#C8A96A]/40 hover:border-[#DFC793]/80 opacity-95 hover:opacity-100'
                  } focus:outline-none`}
                >
                  <div className="aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden relative">
                    <img
                      src={slide.imageUrl}
                      alt={slide.alt || slide.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      fetchPriority="high"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#031F17]/95 via-[#031F17]/30 to-transparent" />

                    {/* Zoom icon hint on desktop hover */}
                    <div className="hidden sm:flex absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/45 border border-[#DFC793]/50 text-[#DFC793] items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5" />
                    </div>

                    {/* Caption overlay (optimized cleanly for narrow Android screens & spacious on desktop) */}
                    <div className="absolute bottom-0 left-0 right-0 p-1.5 sm:p-3.5">
                      {slide.locationOrLabel && (
                        <span className="hidden sm:block text-[10px] font-bold uppercase tracking-[0.16em] text-[#DFC793] mb-0.5 truncate">
                          {slide.locationOrLabel}
                        </span>
                      )}
                      <p className="font-serif-luxury text-[10px] sm:text-sm lg:text-base font-bold text-white leading-tight line-clamp-2">
                        {slide.title}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Indicator Dots */}
          {slides.length > 1 && (
            <div className="flex items-center justify-center gap-1.5 mt-3">
              {slides.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => goToSlide(idx)}
                  aria-label={`Pilih gambar ${idx + 1}: ${s.title}`}
                  className={`h-1.5 sm:h-2 rounded-full transition-all ${
                    activeIndex === idx
                      ? 'w-5 sm:w-7 bg-[#DFC793]'
                      : 'w-1.5 sm:w-2 bg-white/30 hover:bg-white/60'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Full-Size Lightbox Preview on Tap */}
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
              aria-label="Tutup pratinjau"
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
                <h3 className="font-serif-luxury text-xl font-bold text-white">
                  {activeLightbox.title}
                </h3>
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
                <span>Tanya Info WA</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
