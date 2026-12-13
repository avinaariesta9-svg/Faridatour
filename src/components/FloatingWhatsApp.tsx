import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';
import { trackWhatsAppClick } from '../lib/analytics';

export const FloatingWhatsApp: React.FC = () => {
  const { siteConfig } = useCms();
  const waDigits =
    (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waUrl = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <aside aria-label="Kontak Cepat WhatsApp" className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
      <div className="hidden sm:block bg-white text-[#063B2C] text-xs font-medium py-1.5 px-3.5 rounded-full shadow-md border border-[#E5DEC9]">
        Konsultasi WhatsApp · <span className="text-[#9E7F43] font-semibold">{siteConfig.ownerName}</span>
      </div>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackWhatsAppClick()}
        aria-label={`Hubungi WhatsApp ${siteConfig.ownerName} (${siteConfig.whatsappDisplay})`}
        className="w-13 h-13 sm:w-14 sm:h-14 bg-[#064E3B] hover:bg-[#043628] text-[#DFC793] rounded-full flex items-center justify-center shadow-lg border border-[#C8A96A] hover:scale-105 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </aside>
  );
};
