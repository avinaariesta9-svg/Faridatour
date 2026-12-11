import React from 'react';
import { MessageCircle } from 'lucide-react';
import { useCms } from '../context/CmsContext';

export const FloatingWhatsApp: React.FC = () => {
  const { siteConfig } = useCms();
  const waUrl = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <aside aria-label="Kontak Cepat WhatsApp" className="fixed bottom-5 right-5 z-40 flex items-center gap-3">
      <div className="hidden sm:block bg-white text-[#0D0D0D] text-xs font-medium py-1.5 px-3.5 rounded-full shadow-md border border-[#E5E5E5]">
        Teman Info Umroh · <span className="text-[#9E7F43] font-semibold">Tanya {siteConfig.ownerName}</span>
      </div>
      <a
        href={waUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Hubungi WhatsApp ${siteConfig.ownerName} (${siteConfig.whatsappDisplay})`}
        className="w-13 h-13 sm:w-14 sm:h-14 bg-[#0D0D0D] hover:bg-[#222222] text-[#DFC793] rounded-full flex items-center justify-center shadow-lg border border-[#C8A96A] hover:scale-105 active:scale-95 transition-transform"
      >
        <MessageCircle className="w-6 h-6" />
      </a>
    </aside>
  );
};
