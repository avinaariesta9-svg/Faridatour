import React from 'react';
import { User, MessageCircle, MapPin, CheckCircle2, ShieldCheck, Wallet, FileText } from 'lucide-react';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';

interface AboutSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const { siteConfig } = useCms();
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <section id="profil" className="scroll-mt-20 py-20 sm:py-24 bg-white border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Clean Circular Editorial Portrait Frame */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full p-2.5 bg-[#F7F7F5] border border-[#C8A96A]/70 shadow-xs flex items-center justify-center mb-6">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#F7F7F5] flex items-center justify-center">
                {siteConfig.aboutProfileImageUrl ? (
                  <img
                    src={siteConfig.aboutProfileImageUrl}
                    alt={`Foto Profil ${siteConfig.ownerName}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#555555] p-5 space-y-2">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#C8A96A]/55 flex items-center justify-center text-[#9E7F43]">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-semibold text-[#0D0D0D]">
                      Foto Asli {siteConfig.ownerName}
                    </span>
                    <span className="text-[11px] text-[#666666] leading-tight">
                      Pendamping Informasi Umroh &amp; Haji
                    </span>
                  </div>
                )}
              </div>
            </div>

            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7F43] font-semibold">
              {siteConfig.ownerRole}
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#0D0D0D] mt-1">
              {siteConfig.ownerName}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-[#666666] mt-2">
              <MapPin className="w-3.5 h-3.5 text-[#9E7F43]" />
              <span>{siteConfig.ownerCity}</span>
            </div>
          </div>

          {/* Right Column: Generous Editorial Typography & Hairline Pillars */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-2.5">
              Profil Pendamping
            </span>

            <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#0D0D0D] font-bold leading-tight mb-6 text-balance">
              {siteConfig.aboutHeading}
            </h2>

            <blockquote className="text-base sm:text-lg text-[#222222] leading-relaxed font-light py-5 border-y border-[#E5E5E5] mb-8">
              &ldquo;{siteConfig.aboutQuote}&rdquo;
            </blockquote>

            {/* 4 Minimalist Value Rows */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 mb-9">
              <div className="flex items-start gap-3">
                <Wallet className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0D0D0D] uppercase tracking-wider">
                    Memahami Biaya
                  </h4>
                  <p className="text-xs text-[#555555] mt-1 leading-relaxed font-light">
                    Transparansi komponen pengeluaran riil tanpa biaya tersembunyi.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0D0D0D] uppercase tracking-wider">
                    Persyaratan &amp; Berkas
                  </h4>
                  <p className="text-xs text-[#555555] mt-1 leading-relaxed font-light">
                    Panduan lengkap paspor, vaksinasi, buku nikah, dan dokumen keluarga.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0D0D0D] uppercase tracking-wider">
                    Memilih Travel Resmi
                  </h4>
                  <p className="text-xs text-[#555555] mt-1 leading-relaxed font-light">
                    Verifikasi travel berizin Kemenag agar keberangkatan aman dan terjamin.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#0D0D0D] uppercase tracking-wider">
                    Perencanaan Tabungan
                  </h4>
                  <p className="text-xs text-[#555555] mt-1 leading-relaxed font-light">
                    Menata alokasi waktu dan tabungan berkah untuk keluarga maupun orang tua.
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#0D0D0D] hover:bg-[#222222] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                <span>Konsultasi via WhatsApp ({siteConfig.whatsappDisplay})</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('booking-kontak')}
                className="text-xs text-[#0D0D0D] hover:text-[#9E7F43] font-semibold transition-colors"
              >
                Temu di {siteConfig.cityLabel} &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
