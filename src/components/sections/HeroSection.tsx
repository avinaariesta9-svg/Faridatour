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
    <div
      id="beranda"
      className="relative min-h-[82vh] sm:min-h-[88vh] flex flex-col justify-between pt-28 sm:pt-36 pb-12 sm:pb-16 overflow-hidden bg-[#0D0D0D]"
    >
      {/* Background Image: Holy Ka'bah / Masjidil Haram */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.heroImageUrl}
          alt="Masjidil Haram Makkah Al-Mukarramah"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
        />
        {/* Clean Dark Editorial Scrim Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/62 to-black/88" />
      </div>

      {/* Centered Headline & Subtitle */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 w-full flex-1 flex flex-col items-center justify-center text-center py-8 sm:py-12">
        {siteConfig.cityLabel && (
          <span className="text-xs sm:text-sm uppercase tracking-[0.34em] text-[#DFC793] font-semibold mb-4">
            {siteConfig.cityLabel}
          </span>
        )}

        <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl text-white font-bold tracking-wide leading-[1.08] mb-5 text-balance uppercase">
          {siteConfig.heroTitle}
        </h1>

        <p className="text-sm sm:text-lg lg:text-xl text-[#F5F5F5] font-medium tracking-wide max-w-3xl mb-6 leading-relaxed">
          {siteConfig.heroSubtitle}
        </p>

        <div className="w-16 h-px bg-[#C8A96A]/85 mx-auto mb-5" />

        {siteConfig.tagline && (
          <p className="font-serif-luxury italic text-base sm:text-xl text-[#DFC793]/95 font-normal tracking-wide max-w-2xl mb-9 leading-relaxed">
            &ldquo;{siteConfig.tagline}&rdquo;
          </p>
        )}

        {/* Primary & Secondary CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#C8A96A] to-[#A68546] text-[#0D0D0D] border border-[#DFC793] font-bold text-xs uppercase tracking-[0.18em] rounded-full hover:brightness-110 transition-all shadow-lg whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#0D0D0D]" />
            <span>Konsultasi Gratis WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => onNavigate('layanan')}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-white hover:text-[#DFC793] text-xs font-semibold uppercase tracking-[0.18em] border border-white/25 hover:border-[#C8A96A]/70 rounded-full transition-colors whitespace-nowrap"
          >
            <span>Lihat Layanan</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Minimalist 3-Pillar Hairline Summary */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-8 border-t border-[#C8A96A]/35">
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
    </div>
  );
};
