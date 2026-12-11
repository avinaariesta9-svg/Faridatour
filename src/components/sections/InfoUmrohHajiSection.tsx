import React from 'react';
import { MessageCircle, BookOpen, Building2, ArrowRight } from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import heroHotelMakkahImg from '../../assets/images/hero_hotel_makkah.jpg';
import heroArmadaTaxiImg from '../../assets/images/hero_armada_taxi.jpg';
import { useCms } from '../../context/CmsContext';
import { BookingHotelTaxiCard } from '../BookingHotelTaxiCard';
import { CmsServiceItem } from '../../data/defaultCmsContent';

interface InfoUmrohHajiSectionProps {
  onSelectTopic?: (topic: string) => void;
  onOpenPanduan?: () => void;
  onOpenFasilitas?: () => void;
}

export const InfoUmrohHajiSection: React.FC<InfoUmrohHajiSectionProps> = ({
  onSelectTopic,
  onOpenPanduan,
  onOpenFasilitas,
}) => {
  const { siteConfig, services } = useCms();

  const featuredServices: CmsServiceItem[] = services.filter(
    (s) => s.kind === 'program' || s.kind === 'layanan'
  );

  const getFallbackImage = (srv: CmsServiceItem) => {
    if (srv.imageUrl) return srv.imageUrl;
    const lower = srv.title.toLowerCase();
    if (lower.includes('hotel')) return heroHotelMakkahImg;
    if (lower.includes('taxi') || lower.includes('transport')) return heroArmadaTaxiImg;
    return kabahImg;
  };

  const getWhatsAppHref = (srv: CmsServiceItem) => {
    const lower = srv.title.toLowerCase();
    const isTanahSuciPartner =
      lower.includes('hotel') || lower.includes('taxi') || lower.includes('transport');

    if (isTanahSuciPartner) {
      const partnerWa =
        (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') ||
        '966567744379';
      const msg = `Assalamu'alaikum ${siteConfig.hotelTaxiContactName}, saya ingin bertanya dan memesan layanan ${srv.title} melalui ${siteConfig.brandName}.`;
      return `https://wa.me/${partnerWa}?text=${encodeURIComponent(msg)}`;
    }

    const ownerWa =
      (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
    const msg = `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya mengenai informasi ${srv.title} di ${siteConfig.brandName}.`;
    return `https://wa.me/${ownerWa}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div id="layanan-unggulan" className="py-20 sm:py-28 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* 5. LAYANAN UNGGULAN (Foto Kiri, Nama & Deskripsi Tengah, Tombol WhatsApp Kanan) */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7F43] block mb-2">
              Layanan Unggulan
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#0D0D0D] font-bold leading-tight text-balance">
              {siteConfig.paketHeading}
            </h2>
            <p className="text-xs sm:text-sm text-[#555555] leading-relaxed font-light mt-3">
              {siteConfig.paketDesc}
            </p>
          </div>
          <span className="text-xs text-[#666666] shrink-0">
            Konsultasi Resmi &amp; Transparan via WhatsApp
          </span>
        </div>

        {/* Clean Horizontal Service Rows */}
        <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5] mb-16">
          {featuredServices.map((srv) => {
            const waLink = getWhatsAppHref(srv);
            return (
              <div
                key={srv.id}
                className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-7 group"
              >
                {/* Left: Small Photo + Title & Description */}
                <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1 min-w-0">
                  <div className="w-20 h-20 sm:w-28 sm:h-24 rounded-2xl overflow-hidden bg-[#111111] border border-[#E5E5E5] shrink-0">
                    <img
                      src={getFallbackImage(srv)}
                      alt={srv.imageAlt || srv.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>

                  <div className="min-w-0 flex-1 space-y-1.5">
                    <span className="text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7F43] block">
                      {srv.category}
                    </span>
                    <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#0D0D0D] leading-snug">
                      {srv.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#555555] leading-relaxed font-light line-clamp-2 max-w-2xl">
                      {srv.summary}
                    </p>
                    {(srv.durationLabel || srv.priceLabel) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-[11px] text-[#666666]">
                        {srv.priceLabel && <span>{srv.priceLabel}</span>}
                        {srv.durationLabel && <span>· {srv.durationLabel}</span>}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right: WhatsApp CTA + Subtle Consultation Form Trigger */}
                <div className="flex flex-row sm:flex-col items-center sm:items-end justify-between sm:justify-center gap-3 shrink-0 pt-2 sm:pt-0">
                  <a
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-2xs whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                    <span>WhatsApp</span>
                  </a>
                  {onSelectTopic && (
                    <button
                      type="button"
                      onClick={() => onSelectTopic(srv.title)}
                      className="text-[11px] font-semibold text-[#555555] hover:text-[#9E7F43] transition-colors whitespace-nowrap"
                    >
                      Tanya Detail &rarr;
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Preserved Access to Panduan Edukasi & Dokumentasi Hotel/Transportasi */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 mb-16">
          <div className="bg-[#F7F7F5] rounded-2xl p-8 sm:p-10 border border-[#E5E5E5] text-center flex flex-col justify-between items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7F43] mb-2">
                <BookOpen className="w-4 h-4 text-[#9E7F43]" />
                <span>Bekal Calon Jamaah</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0D0D0D] mb-3">
                {siteConfig.panduanTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-7 leading-relaxed font-light">
                {siteConfig.panduanDesc}
              </p>
            </div>
            <a
              href="#panduan"
              onClick={(e) => {
                e.preventDefault();
                onOpenPanduan?.();
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
            >
              <span>Baca Panduan Selengkapnya</span>
              <ArrowRight className="w-4 h-4 text-[#DFC793]" />
            </a>
          </div>

          <div className="bg-[#F7F7F5] rounded-2xl p-8 sm:p-10 border border-[#E5E5E5] text-center flex flex-col justify-between items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#9E7F43] mb-2">
                <Building2 className="w-4 h-4 text-[#9E7F43]" />
                <span>Dokumentasi Fasilitas</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0D0D0D] mb-3">
                {siteConfig.fasilitasTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#555555] max-w-md mx-auto mb-7 leading-relaxed font-light">
                {siteConfig.fasilitasDesc}
              </p>
            </div>
            <a
              href="#fasilitas"
              onClick={(e) => {
                e.preventDefault();
                onOpenFasilitas?.();
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
            >
              <span>Lihat Fasilitas</span>
              <ArrowRight className="w-4 h-4 text-[#DFC793]" />
            </a>
          </div>
        </div>

        {/* Preserved Direct Booking Hotel & Taxi Card */}
        <div id="booking-tanah-suci">
          <BookingHotelTaxiCard />
        </div>
      </div>
    </div>
  );
};
