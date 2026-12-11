import React from 'react';
import { MessageCircle } from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import heroHotelMakkahImg from '../../assets/images/hero_hotel_makkah.jpg';
import heroArmadaTaxiImg from '../../assets/images/hero_armada_taxi.jpg';
import { useCms } from '../../context/CmsContext';
import { CmsServiceItem } from '../../data/defaultCmsContent';

export const LayananUnggulanSection: React.FC = () => {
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

  const getBookingHref = (srv: CmsServiceItem) => {
    const lower = srv.title.toLowerCase();
    const isTanahSuciBooking =
      lower.includes('hotel') || lower.includes('taxi') || lower.includes('transport');

    if (isTanahSuciBooking) {
      const partnerWa =
        (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') ||
        '966567744379';
      const msg = `Assalamu'alaikum ${siteConfig.hotelTaxiContactName || 'H ASHRAF B'}, saya ingin booking layanan ${srv.title} melalui ${siteConfig.brandName}.`;
      return `https://wa.me/${partnerWa}?text=${encodeURIComponent(msg)}`;
    }

    const ownerWa =
      (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
    const msg = `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya dan booking informasi ${srv.title} di ${siteConfig.brandName}.`;
    return `https://wa.me/${ownerWa}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <section
      id="layanan-unggulan"
      className="py-20 sm:py-28 bg-white border-b border-[#E5E5E5]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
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
            Booking &amp; Konsultasi Resmi via WhatsApp
          </span>
        </div>

        <div className="divide-y divide-[#E5E5E5] border-y border-[#E5E5E5]">
          {featuredServices.map((srv) => {
            const bookingHref = getBookingHref(srv);
            return (
              <div
                key={srv.id}
                className="py-6 sm:py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-7 group"
              >
                <div className="flex items-start sm:items-center gap-4 sm:gap-6 flex-1 min-w-0">
                  <div className="w-20 h-20 sm:w-28 sm:h-24 rounded-2xl overflow-hidden bg-[#0D0D0D] border border-[#E5E5E5] shrink-0">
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
                  </div>
                </div>

                <div className="shrink-0 pt-1 sm:pt-0">
                  <a
                    href={bookingHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-2xs whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                    <span>Booking</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
