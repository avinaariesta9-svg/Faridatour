import React, { useMemo, useRef, useState } from 'react';
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  UserCheck,
  X,
  ZoomIn,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { CmsMediaItem } from '../../data/defaultCmsContent';
import { trackWhatsAppClick } from '../../lib/analytics';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import nabawiImg from '../../assets/images/masjid_nabawi_medina_1794477014619.jpg';
import galeriThawafImg from '../../assets/images/galeri_thawaf_kabah_1796942181672.jpg';
import galeriPayungNabawiImg from '../../assets/images/galeri_payung_nabawi_1796942181067.jpg';
import pesawatImg from '../../assets/images/pesawat_penerbangan_umroh.jpg';

type GalleryTab = 'semua' | 'masjid' | 'hotel' | 'transportasi';

export const GaleriSection: React.FC = () => {
  const {
    siteConfig,
    hotelMedia,
    transportasiMedia,
    hotelTaxiSliderMedia,
    baitullahMedia,
  } = useCms();

  const [activeTab, setActiveTab] = useState<GalleryTab>('semua');
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  // Gabungkan foto Masjidil Haram, Masjid Nabawi, dokumentasi jamaah, pesawat, hotel, dan transportasi (termasuk unggahan Admin)
  const galleryItems = useMemo(() => {
    const curatedHighlight: CmsMediaItem[] = [
      {
        id: 'curated-masjidil-haram',
        section: 'galeri_baitullah',
        locationOrLabel: 'Masjidil Haram',
        title: "Masjidil Haram & Ka'bah Al-Musyarrafah",
        description: 'Suasana thawaf dan kekhusyukan jamaah di pelataran Baitullah, Makkah.',
        imageUrl: kabahImg,
        alt: "Masjidil Haram dan Ka'bah Makkah Al-Mukarramah",
        order: 1,
      },
      {
        id: 'curated-masjid-nabawi',
        section: 'galeri_baitullah',
        locationOrLabel: 'Masjid Nabawi',
        title: 'Masjid Nabawi & Kubah Hijau',
        description: 'Ketenangan beribadah di Madinah Al-Munawwarah bersama rombongan jamaah.',
        imageUrl: nabawiImg,
        alt: 'Masjid Nabawi dan Kubah Hijau Madinah Al-Munawwarah',
        order: 2,
      },
      {
        id: 'curated-dokumentasi-jamaah',
        section: 'galeri_baitullah',
        locationOrLabel: 'Dokumentasi Jamaah',
        title: 'Kebersamaan & Ibadah Jamaah',
        description: 'Momen kekhusyukan jamaah saat thawaf dan berdoa di Tanah Suci.',
        imageUrl: galeriThawafImg,
        alt: 'Dokumentasi ibadah jamaah umroh di Masjidil Haram',
        order: 3,
      },
      {
        id: 'curated-pelataran-nabawi',
        section: 'galeri_baitullah',
        locationOrLabel: 'Dokumentasi Jamaah',
        title: 'Payung Pelataran Masjid Nabawi',
        description: 'Suasana pagi hari yang teduh di pelataran Masjid Nabawi Madinah.',
        imageUrl: galeriPayungNabawiImg,
        alt: 'Dokumentasi jamaah di pelataran payung Masjid Nabawi',
        order: 4,
      },
      {
        id: 'curated-pesawat-umroh',
        section: 'galeri_baitullah',
        locationOrLabel: 'Penerbangan',
        title: 'Maskapai Penerbangan Internasional',
        description: 'Penerbangan langsung maupun transit nyaman menuju Jeddah dan Madinah.',
        imageUrl: pesawatImg,
        alt: 'Pesawat penerbangan jamaah umroh dan haji',
        order: 5,
      },
    ];

    const seenUrls = new Set<string>();
    const combined: Array<CmsMediaItem & { filterGroup: Exclude<GalleryTab, 'semua'> }> = [];

    const pushUnique = (
      items: CmsMediaItem[],
      group: Exclude<GalleryTab, 'semua'>
    ) => {
      for (const item of items) {
        if (!item.imageUrl || seenUrls.has(item.imageUrl)) continue;
        seenUrls.add(item.imageUrl);
        combined.push({ ...item, filterGroup: group });
      }
    };

    pushUnique(curatedHighlight.slice(0, 4), 'masjid');
    pushUnique(curatedHighlight.slice(4), 'transportasi');
    pushUnique(hotelMedia, 'hotel');
    pushUnique(transportasiMedia, 'transportasi');
    pushUnique(hotelTaxiSliderMedia, 'transportasi');
    pushUnique(baitullahMedia, 'masjid');

    return combined;
  }, [baitullahMedia, hotelMedia, hotelTaxiSliderMedia, transportasiMedia]);

  const filteredItems = useMemo(() => {
    if (activeTab === 'semua') return galleryItems;
    return galleryItems.filter((item) => item.filterGroup === activeTab);
  }, [activeTab, galleryItems]);

  const handleTabChange = (tab: GalleryTab) => {
    setActiveTab(tab);
    setActiveIndex(0);
    setLightboxIdx(null);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const scrollToSlide = (index: number) => {
    const container = sliderRef.current;
    if (!container || filteredItems.length === 0) return;
    const bounded = Math.max(0, Math.min(filteredItems.length - 1, index));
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
    if (!container || filteredItems.length === 0) return;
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

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const partnerWaDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';
  const partnerWaHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin booking Hotel / Taxi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;

  const activeLightbox =
    lightboxIdx !== null && filteredItems[lightboxIdx] ? filteredItems[lightboxIdx] : null;

  const tabs: { id: GalleryTab; label: string }[] = [
    { id: 'semua', label: 'Semua Foto' },
    { id: 'masjid', label: 'Masjid & Jamaah' },
    { id: 'hotel', label: 'Hotel Makkah & Madinah' },
    { id: 'transportasi', label: 'Pesawat & Transportasi' },
  ];

  return (
    <section
      id="galeri"
      className="scroll-mt-20 py-16 sm:py-20 bg-[#FAF9F5] border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading + Manual Navigation Arrows */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-5 mb-8">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-1.5">
              Galeri Perjalanan
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#063B2C] leading-tight">
              Masjidil Haram, Masjid Nabawi, Hotel &amp; Transportasi
            </h2>
            <p className="text-xs sm:text-sm text-[#44564F] mt-2 font-light leading-relaxed">
              Dokumentasi suasana ibadah di Tanah Suci, akomodasi hotel, armada penerbangan, serta transportasi jamaah.
            </p>
          </div>

          {filteredItems.length > 1 && (
            <div className="flex items-center gap-2 shrink-0 self-start md:self-auto">
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex - 1)}
                disabled={activeIndex <= 0}
                aria-label="Foto galeri sebelumnya"
                className="w-10 h-10 rounded-full bg-white border border-[#C8A96A]/70 text-[#064E3B] flex items-center justify-center hover:bg-[#064E3B] hover:text-[#DFC793] disabled:opacity-40 transition-all shadow-2xs"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSlide(activeIndex + 1)}
                disabled={activeIndex >= filteredItems.length - 1}
                aria-label="Foto galeri berikutnya"
                className="w-10 h-10 rounded-full bg-white border border-[#C8A96A]/70 text-[#064E3B] flex items-center justify-center hover:bg-[#064E3B] hover:text-[#DFC793] disabled:opacity-40 transition-all shadow-2xs"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-7">
          {tabs.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTabChange(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold transition-all border ${
                  selected
                    ? 'bg-[#064E3B] text-white border-[#C8A96A]'
                    : 'bg-white text-[#44564F] border-[#E5DEC9] hover:border-[#C8A96A] hover:text-[#063B2C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Manual 3-Column Horizontal Slider (Tanpa Autoplay) */}
        {filteredItems.length > 0 ? (
          <>
            <div
              ref={sliderRef}
              onScroll={handleTrackScroll}
              className="flex gap-3 sm:gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 touch-pan-x [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {filteredItems.map((slide, idx) => (
                <button
                  key={`${slide.id}-${idx}`}
                  type="button"
                  onClick={() => setLightboxIdx(idx)}
                  className="shrink-0 w-[calc((100%-24px)/3)] min-w-[110px] sm:w-[calc((100%-40px)/3)] snap-start bg-white rounded-2xl overflow-hidden border border-[#E5DEC9] hover:border-[#C8A96A] transition-all text-left group shadow-2xs hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#C8A96A]"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#042F24]">
                    <img
                      src={slide.imageUrl}
                      alt={slide.alt || slide.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#042F24]/70 via-transparent to-transparent" />
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-[#042F24]/75 border border-[#C8A96A]/60 text-[#DFC793] flex items-center justify-center opacity-85 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
                      <ZoomIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 space-y-1">
                    {slide.locationOrLabel && (
                      <span className="hidden sm:block text-[10px] font-semibold uppercase tracking-[0.16em] text-[#9E7F43] truncate">
                        {slide.locationOrLabel}
                      </span>
                    )}
                    <h3 className="font-serif-luxury text-xs sm:text-base font-bold text-[#063B2C] leading-snug line-clamp-1">
                      {slide.title}
                    </h3>
                    {slide.description && (
                      <p className="hidden sm:line-clamp-2 text-xs text-[#44564F] font-light leading-relaxed">
                        {slide.description}
                      </p>
                    )}
                  </div>
                </button>
              ))}
            </div>

            {filteredItems.length > 3 && (
              <div className="flex items-center justify-center gap-1.5 pt-4">
                {filteredItems.map((s, idx) => (
                  <button
                    key={`${s.id}-dot-${idx}`}
                    type="button"
                    onClick={() => scrollToSlide(idx)}
                    aria-label={`Lihat foto ${idx + 1}: ${s.title}`}
                    className={`h-1.5 sm:h-2 rounded-full transition-all ${
                      activeIndex === idx
                        ? 'w-5 sm:w-6 bg-[#064E3B]'
                        : 'w-1.5 sm:w-2 bg-[#C8A96A]/45 hover:bg-[#C8A96A]'
                    }`}
                  />
                ))}
              </div>
            )}
          </>
        ) : (
          <div className="rounded-2xl border border-dashed border-[#C8A96A]/60 bg-white p-8 text-center text-xs text-[#44564F]">
            Belum ada foto pada kategori ini.
          </div>
        )}

        {/* Single Mitra Resmi H ASHRAF B Profile Card */}
        <div className="mt-10 rounded-3xl bg-white border border-[#C8A96A]/55 p-5 sm:p-8 shadow-2xs">
          <div className="flex flex-col sm:flex-row items-center sm:items-stretch gap-6 sm:gap-8">
            <div className="w-40 sm:w-44 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#C8A96A]/75 bg-[#042F24] shrink-0 shadow-sm flex items-center justify-center">
              {siteConfig.partnerProfileImageUrl ? (
                <img
                  src={siteConfig.partnerProfileImageUrl}
                  alt={partnerName}
                  className="w-full h-full object-cover object-top"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div className="flex flex-col items-center justify-center text-center p-4 space-y-2.5 text-white">
                  <div className="w-14 h-14 rounded-2xl bg-[#064E3B] border border-[#C8A96A]/75 flex items-center justify-center text-[#DFC793]">
                    <UserCheck className="w-7 h-7" />
                  </div>
                  <span className="font-serif-luxury text-base font-bold tracking-wider">
                    {partnerName}
                  </span>
                </div>
              )}
            </div>

            <div className="flex-1 flex flex-col justify-center text-center sm:text-left space-y-3">
              <div>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.2em] text-[#9E7F43]">
                  <Building2 className="w-3.5 h-3.5" />
                  <span>Mitra Booking Tanah Suci</span>
                </span>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mt-1">
                  {partnerName}
                </h3>
                <p className="text-xs sm:text-sm text-[#44564F] font-light leading-relaxed mt-1">
                  {siteConfig.hotelTaxiNote || 'Mitra Booking Hotel & Taxi Makkah – Madinah'}
                </p>
              </div>

              <div className="pt-1 flex justify-center sm:justify-start">
                <a
                  href={partnerWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('taxi_transportasi')}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#064E3B] hover:bg-[#043628] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                  <span>WhatsApp {partnerWaDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox Pratinjau Foto */}
      {activeLightbox && lightboxIdx !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#042F24]/90 backdrop-blur-xs"
          onClick={() => setLightboxIdx(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/65"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Tutup pratinjau foto"
              className="absolute top-4 right-4 z-10 p-2 rounded-full bg-[#042F24]/80 text-white hover:text-[#DFC793] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="aspect-[16/10] w-full bg-[#042F24] relative flex items-center justify-center">
              <img
                src={activeLightbox.imageUrl}
                alt={activeLightbox.alt || activeLightbox.title}
                className="w-full h-full object-contain"
              />

              {filteredItems.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null
                          ? 0
                          : (prev - 1 + filteredItems.length) % filteredItems.length
                      )
                    }
                    aria-label="Foto sebelumnya"
                    className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#042F24]/80 text-white hover:text-[#DFC793]"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxIdx((prev) =>
                        prev === null ? 0 : (prev + 1) % filteredItems.length
                      )
                    }
                    aria-label="Foto berikutnya"
                    className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-[#042F24]/80 text-white hover:text-[#DFC793]"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 bg-white border-t border-[#E5DEC9]">
              {activeLightbox.locationOrLabel && (
                <span className="text-[11px] uppercase tracking-[0.18em] text-[#9E7F43] font-semibold block">
                  {activeLightbox.locationOrLabel}
                </span>
              )}
              <h4 className="font-serif-luxury text-xl font-bold text-[#063B2C] mt-0.5">
                {activeLightbox.title}
              </h4>
              {activeLightbox.description && (
                <p className="text-xs sm:text-sm text-[#44564F] font-light leading-relaxed mt-1">
                  {activeLightbox.description}
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
