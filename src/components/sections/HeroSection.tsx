import React from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { siteConfig } = useCms();
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="beranda"
      className="relative min-h-[86vh] sm:min-h-[92vh] flex flex-col justify-between pt-28 sm:pt-36 pb-10 sm:pb-14 overflow-hidden bg-[#0D0D0D]"
    >
      {/* Background Image: Holy Ka'bah / Masjidil Haram */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.heroImageUrl}
          alt="Masjidil Haram Ka'bah Makkah Al-Mukarramah"
          className="w-full h-full object-cover object-center scale-[1.02]"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
        />
        {/* Transparent Black Editorial Overlay */}
        <div className="absolute inset-0 bg-black/45" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/45 to-[#0D0D0D]/92" />
      </div>

      {/* Centered Editorial Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 w-full flex-1 flex flex-col items-center justify-center text-center py-10 sm:py-16">
        {siteConfig.cityLabel && (
          <div className="inline-flex items-center gap-3 mb-5">
            <span className="w-6 sm:w-8 h-px bg-[#C8A96A]/75" />
            <span className="text-[11px] sm:text-xs uppercase tracking-[0.34em] text-[#DFC793] font-semibold">
              {siteConfig.cityLabel}
            </span>
            <span className="w-6 sm:w-8 h-px bg-[#C8A96A]/75" />
          </div>
        )}

        <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-[4.25rem] text-white font-bold tracking-[0.06em] leading-[1.08] uppercase drop-shadow-md text-balance">
          FARIDA TOUR TRAVEL
        </h1>

        <p className="mt-4 sm:mt-5 text-xs sm:text-base lg:text-lg text-[#DFC793] font-semibold tracking-[0.22em] uppercase max-w-3xl leading-relaxed">
          LAYANAN HOTEL &amp; TRANSPORTASI MAKKAH MADINAH
        </p>

        <div className="w-24 h-px bg-gradient-to-r from-transparent via-[#C8A96A] to-transparent mx-auto my-6" />

        {siteConfig.tagline && (
          <p className="font-serif-luxury italic text-sm sm:text-lg text-white/88 font-normal tracking-wide max-w-2xl mb-9 leading-relaxed">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>
        )}

        {/* Primary WhatsApp Booking & Secondary Layanan CTAs */}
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

      {/* Minimalist 3-Pillar Hairline Summary */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-7 border-t border-[#C8A96A]/35">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center sm:text-left">
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC793]">
              {siteConfig.pillar1Title}
            </h2>
            <p className="text-xs text-white/80 mt-1 font-light leading-relaxed">
              {siteConfig.pillar1Desc}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC793]">
              {siteConfig.pillar2Title}
            </h2>
            <p className="text-xs text-white/80 mt-1 font-light leading-relaxed">
              {siteConfig.pillar2Desc}
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#DFC793]">
              {siteConfig.pillar3Title}
            </h2>
            <p className="text-xs text-white/80 mt-1 font-light leading-relaxed">
              {siteConfig.pillar3Desc}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
