import React from 'react';
import { MessageCircle, BookOpen, MapPin, HeartHandshake, ShieldCheck } from 'lucide-react';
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
    <div className="relative min-h-[88vh] sm:min-h-[92vh] flex items-center pt-24 sm:pt-28 pb-16 sm:pb-20 overflow-hidden bg-[#04281E]">
      {/* Background Image: Holy Ka'bah at Masjidil Haram */}
      <div className="absolute inset-0 z-0">
        <img
          src={siteConfig.heroImageUrl}
          alt="Keagungan Ka'bah di Masjidil Haram Makkah Al-Mukarramah"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
        />
        {/* Measured Luxury Emerald Scrim for high contrast & champagne gold accents */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#04281E]/92 via-[#063B2C]/75 to-[#063B2C]/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/92 via-transparent to-[#04281E]/50" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-10 sm:py-12">
        <div className="max-w-3xl">
          {/* City Label & Official Tagline (Tanpa Duplikasi Logo/Nama Brand) */}
          <div className="mb-5 space-y-2">
            {siteConfig.cityLabel && (
              <div className="text-xs uppercase tracking-[0.24em] text-[#DFC793] font-semibold">
                {siteConfig.cityLabel}
              </div>
            )}
            {siteConfig.tagline && (
              <p className="text-sm sm:text-base text-[#FAF8F3]/95 font-normal tracking-wide leading-relaxed border-l-2 border-[#C8A96A]/70 pl-3.5">
                {siteConfig.tagline}
              </p>
            )}
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-5xl lg:text-6xl text-white font-bold leading-[1.12] mb-5 max-w-2xl text-balance">
            {siteConfig.heroTitle}
          </h1>

          <p className="text-base sm:text-lg text-[#FAF8F3]/90 leading-relaxed max-w-2xl mb-9 font-light">
            {siteConfig.heroSubtitle}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-12">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#059669] via-[#047857] to-[#065F46] text-white border border-[#C8A96A]/55 font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:brightness-110 active:scale-98 transition-all shadow-lg whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>KONSULTASI GRATIS VIA WHATSAPP</span>
            </a>

            <button
              onClick={() => {
                const el = document.getElementById('paket');
                if (el) {
                  const y = el.getBoundingClientRect().top + window.pageYOffset - 80;
                  window.scrollTo({ top: y, behavior: 'smooth' });
                } else {
                  onNavigate('paket');
                }
              }}
              className="inline-flex items-center justify-center gap-2 px-7 py-4 border border-[#DFC793]/60 text-[#FAF8F3] hover:text-white hover:bg-[#064E3B]/55 text-xs sm:text-sm font-semibold uppercase tracking-widest rounded-full transition-colors whitespace-nowrap"
            >
              <BookOpen className="w-4 h-4 text-[#DFC793]" />
              <span>LIHAT PAKET &amp; INFO</span>
            </button>
          </div>

          {/* 3 Pillars strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-7 pt-8 border-t border-[#C8A96A]/30 text-[#FAF8F3]/85">
            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#DFC793] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-white">{siteConfig.pillar1Title}</h2>
                <p className="text-xs text-[#E4ECE8]/85 mt-1">{siteConfig.pillar1Desc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#DFC793] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-white">{siteConfig.pillar2Title}</h2>
                <p className="text-xs text-[#E4ECE8]/85 mt-1">{siteConfig.pillar2Desc}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#DFC793] shrink-0 mt-0.5" />
              <div>
                <h2 className="text-sm font-semibold text-white">{siteConfig.pillar3Title}</h2>
                <p className="text-xs text-[#E4ECE8]/85 mt-1">{siteConfig.pillar3Desc}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
