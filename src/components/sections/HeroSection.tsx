import React from 'react';
import { MessageCircle, ArrowDown } from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';
import { trackWhatsAppClick } from '../../lib/analytics';

interface HeroSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onNavigate }) => {
  const { siteConfig } = useCms();

  const waDigits = (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const heroBgUrl = siteConfig.heroImageUrl || kabahImg;

  return (
    <section
      id="beranda"
      className="relative pt-24 pb-12 sm:pt-28 sm:pb-16 overflow-hidden bg-[#042F24]"
    >
      {/* Background Foto Masjidil Haram */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroBgUrl}
          alt="Masjidil Haram Makkah Al-Mukarramah"
          className="w-full h-full object-cover object-center"
          referrerPolicy="no-referrer"
          fetchPriority="high"
          decoding="async"
          width="1920"
          height="1080"
        />
        <div className="absolute inset-0 bg-[#042F24]/70" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#042F24]/85 via-[#063B2C]/65 to-[#042F24]/92" />
      </div>

      {/* Compact Editorial Hero Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-[#DFC793] block mb-3">
          {siteConfig.brandName} · {siteConfig.cityLabel}
        </span>

        <h1 className="font-serif-luxury text-3xl sm:text-5xl text-white font-bold leading-[1.12] text-balance drop-shadow-sm">
          Wujudkan Perjalanan Ibadah Anda Bersama Farida Tour Travel
        </h1>

        <p className="mt-3.5 text-xs sm:text-base text-[#E6ECE8] max-w-2xl mx-auto font-light leading-relaxed">
          {siteConfig.tagline} Layanan konsultasi informasi Umroh, Haji, tiket pesawat, serta akomodasi hotel Makkah &amp; Madinah yang amanah dan transparan.
        </p>

        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => onNavigate('paket')}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-[#C8A96A] to-[#B08E4F] text-[#042F24] border border-[#DFC793] font-bold text-xs uppercase tracking-[0.16em] rounded-full hover:brightness-110 transition-all shadow-md whitespace-nowrap"
          >
            <span>Lihat Paket</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </button>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackWhatsAppClick()}
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#064E3B]/90 hover:bg-[#065F46] text-white border border-[#C8A96A]/75 font-bold text-xs uppercase tracking-[0.16em] rounded-full transition-all shadow-md whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC793]" />
            <span>Konsultasi WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
};
