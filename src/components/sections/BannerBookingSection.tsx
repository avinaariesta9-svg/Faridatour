import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

export const BannerBookingSection: React.FC = () => {
  const { siteConfig } = useCms();

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerWaDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const waHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin melakukan booking Hotel / Taxi Makkah & Madinah melalui ${siteConfig.brandName}.`
  )}`;

  return (
    <section
      id="banner"
      className="py-16 sm:py-24 bg-[#0D0D0D] text-white border-y border-[#C8A96A]/45"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="w-14 h-px bg-[#C8A96A] mx-auto mb-5" />
        <span className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#DFC793] block mb-3">
          Reservasi Langsung · {partnerName}
        </span>
        <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-bold tracking-wide text-white leading-tight text-balance">
          Booking Hotel &amp; Taxi 24 Jam
        </h2>
        <p className="text-xs sm:text-base text-white/75 mt-4 max-w-xl mx-auto font-light leading-relaxed">
          Koordinasi akomodasi hotel Makkah &amp; Madinah serta armada taxi jamaah kapan saja melalui WhatsApp resmi mitra kami.
        </p>

        <div className="mt-8 flex justify-center">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-gradient-to-r from-[#C8A96A] to-[#A68546] hover:brightness-110 text-[#0D0D0D] border border-[#DFC793] font-bold text-xs uppercase tracking-[0.18em] rounded-full transition-all shadow-md whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#0D0D0D]" />
            <span>Booking WhatsApp · {partnerWaDisplay}</span>
          </a>
        </div>
        <div className="w-14 h-px bg-[#C8A96A] mx-auto mt-8" />
      </div>
    </section>
  );
};
