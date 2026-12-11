import React from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import heroHotelMakkahImg from '../../assets/images/hero_hotel_makkah.jpg';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';
import { BrandLogo } from '../BrandLogo';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { siteConfig, hotelMedia } = useCms();

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const waHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin bertanya atau booking Hotel & Taxi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;

  const hasCustomHeroUpload = Boolean(siteConfig.heroImageUrl && siteConfig.heroImageUrl !== kabahImg);
  const heroBgUrl = hasCustomHeroUpload
    ? siteConfig.heroImageUrl
    : hotelMedia[0]?.imageUrl || heroHotelMakkahImg;

  return (
    <section
      id="beranda"
      className="relative min-h-[86vh] sm:min-h-[92vh] flex flex-col justify-center pt-28 sm:pt-32 pb-16 sm:pb-20 overflow-hidden bg-[#0D0D0D]"
    >
      {/* Background Foto Hotel */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgUrl}
          alt={`Hotel Pilihan ${siteConfig.brandName}`}
          className="w-full h-full object-cover object-center scale-[1.02]"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[#0D0D0D]/90" />
      </div>

      {/* Centered Logo, Judul, Tagline & Tombol WhatsApp */}
      <div className="relative z-10 max-w-4xl mx-auto px-5 sm:px-8 w-full flex flex-col items-center text-center">
        <div className="mb-6">
          <BrandLogo theme="dark" size="md" showWordmark={false} />
        </div>

        {siteConfig.cityLabel && (
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-6 sm:w-8 h-px bg-[#C8A96A]/75" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#DFC793] font-semibold">
              {siteConfig.cityLabel} · Makkah · Madinah
            </span>
            <span className="w-6 sm:w-8 h-px bg-[#C8A96A]/75" />
          </div>
        )}

        <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-[4.25rem] text-white font-bold tracking-[0.06em] leading-[1.08] uppercase drop-shadow-md text-balance">
          {siteConfig.brandName || 'FARIDA TOUR TRAVEL'}
        </h1>

        <p className="mt-4 text-xs sm:text-base text-[#DFC793] font-semibold tracking-[0.22em] uppercase max-w-2xl leading-relaxed">
          {siteConfig.heroSubtitle || 'Hotel Makkah • Hotel Madinah • Taxi & Transportasi'}
        </p>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent mx-auto my-6" />

        {siteConfig.tagline && (
          <p className="font-serif-luxury italic text-sm sm:text-xl text-white/90 font-normal tracking-wide max-w-2xl mb-9 leading-relaxed">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4 w-full sm:w-auto">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#C8A96A] to-[#A68546] text-[#0D0D0D] border border-[#DFC793] font-bold text-xs uppercase tracking-[0.18em] rounded-full hover:brightness-110 transition-all shadow-lg whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#0D0D0D]" />
            <span>WhatsApp Booking</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('layanan')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-black/35 backdrop-blur-xs text-white hover:text-[#DFC793] text-xs font-semibold uppercase tracking-[0.18em] border border-white/30 hover:border-[#C8A96A]/80 rounded-full transition-colors whitespace-nowrap"
          >
            <span>Lihat Layanan</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
};
