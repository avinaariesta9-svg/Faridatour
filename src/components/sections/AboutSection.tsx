import React from 'react';
import { User, MessageCircle, MapPin, CheckCircle2, ShieldCheck, Wallet, FileText, Compass } from 'lucide-react';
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
    <div id="profil-singkat" className="py-24 sm:py-28 bg-[#FAF8F3] border-b border-[#C8A96A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Profile Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-center mb-20">
          
          {/* Left Column: Photo Card (Dikelola melalui CMS Admin) */}
          <div className="lg:col-span-5">
            <div className="bg-white text-[#14221D] rounded-3xl p-8 sm:p-10 shadow-sm border border-[#C8A96A]/40 relative overflow-hidden flex flex-col items-center text-center">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#064E3B]/8 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none" />

              {/* Photo Frame Container */}
              <div className="relative w-48 h-56 sm:w-56 sm:h-64 rounded-2xl border-2 border-dashed border-[#C8A96A]/65 overflow-hidden bg-[#FAF8F3] flex flex-col items-center justify-center p-4 mb-6 shadow-inner">
                {siteConfig.aboutProfileImageUrl ? (
                  <img
                    src={siteConfig.aboutProfileImageUrl}
                    alt={`Foto Profil ${siteConfig.ownerName}`}
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#44564F] space-y-2.5">
                    <div className="w-16 h-16 rounded-full bg-white border border-[#C8A96A]/50 flex items-center justify-center text-[#064E3B] shadow-2xs">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-semibold text-[#063B2C]">Tempat Foto Profil Asli</span>
                    <span className="text-[11px] text-[#5C6F67] max-w-[180px] leading-tight">
                      Foto asli {siteConfig.ownerName} dikelola melalui Dashboard CMS Admin
                    </span>
                  </div>
                )}
              </div>

              <span className="text-[11px] uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block font-sans">
                {siteConfig.ownerRole}
              </span>
              <h3 className="font-serif-luxury text-3xl font-bold text-[#063B2C] mt-1">
                {siteConfig.ownerName}
              </h3>
              
              <div className="flex items-center gap-1.5 text-xs text-[#44564F] mt-2">
                <MapPin className="w-3.5 h-3.5 text-[#065F46]" />
                <span>{siteConfig.ownerCity}</span>
              </div>
            </div>
          </div>

          {/* Right Column: Profile Content */}
          <div className="lg:col-span-7">
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#065F46] mb-3">
                <Compass className="w-4 h-4 text-[#C8A96A]" />
                <span>Profil Pendamping</span>
              </div>

              <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#063B2C] font-bold leading-tight mb-7">
                {siteConfig.aboutHeading}
              </h2>

              <p className="text-base sm:text-lg text-[#14221D]/90 leading-relaxed font-normal mb-9 bg-white p-6 rounded-2xl border border-[#C8A96A]/35 shadow-2xs">
                &ldquo;{siteConfig.aboutQuote}&rdquo;
              </p>

              {/* 4 Pillars of Help */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-9">
                <div className="p-5 bg-white rounded-2xl border border-[#E5DEC9] shadow-2xs">
                  <div className="flex items-start gap-3">
                    <Wallet className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">Memahami Biaya</h4>
                      <p className="text-xs text-[#44564F] mt-1.5 leading-relaxed">Transparansi komponen pengeluaran riil tanpa jebakan biaya tersembunyi.</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-[#E5DEC9] shadow-2xs">
                  <div className="flex items-start gap-3">
                    <FileText className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">Persyaratan &amp; Berkas</h4>
                      <p className="text-xs text-[#44564F] mt-1.5 leading-relaxed">Panduan lengkap paspor, vaksinasi, buku nikah, dan identitas keluarga.</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-[#E5DEC9] shadow-2xs">
                  <div className="flex items-start gap-3">
                    <ShieldCheck className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">Memilih Travel Resmi</h4>
                      <p className="text-xs text-[#44564F] mt-1.5 leading-relaxed">Kriteria travel berizin Kemenag agar keberangkatan aman dan terjamin.</p>
                    </div>
                  </div>
                </div>

                <div className="p-5 bg-white rounded-2xl border border-[#E5DEC9] shadow-2xs">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#065F46] shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">Perencanaan Tabungan</h4>
                      <p className="text-xs text-[#44564F] mt-1.5 leading-relaxed">Menata alokasi waktu dan tabungan berkah untuk diri maupun orang tua.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Navigation button */}
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-xs"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                  <span>Ngobrol via WhatsApp ({siteConfig.whatsappDisplay})</span>
                </a>
                <button
                  onClick={() => onNavigate('kontak')}
                  className="px-4 py-2.5 text-xs text-[#064E3B] hover:text-[#9E7F43] font-semibold transition-colors"
                >
                  Temu di {siteConfig.cityLabel} →
                </button>
              </div>

            </div>
          </div>

        </div>

        {/* 3. BAGIAN AJAKAN (Call-to-Action) */}
        <div className="bg-gradient-to-br from-[#063B2C] to-[#04281E] text-white rounded-3xl p-8 sm:p-12 border border-[#C8A96A]/45 shadow-md relative overflow-hidden">
          <div className="absolute top-0 right-0 w-72 h-72 bg-[#C8A96A]/15 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-2xl relative z-10">
            <span className="text-xs uppercase tracking-[0.2em] text-[#DFC793] font-semibold block mb-2.5 font-sans">
              Konsultasi Ramah &amp; Terbuka
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-white mb-3.5 leading-tight">
              {siteConfig.aboutCtaHeading}
            </h3>
            <p className="text-sm sm:text-base text-[#D4DFDA] leading-relaxed mb-7 font-light">
              {siteConfig.aboutCtaDesc}
            </p>
            <div>
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-gradient-to-r from-[#059669] to-[#10B981] text-white border border-[#DFC793]/55 font-bold text-xs sm:text-sm uppercase tracking-widest rounded-full hover:brightness-110 active:scale-98 transition-all shadow-md"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                <span>KONSULTASI VIA WHATSAPP ({siteConfig.whatsappDisplay})</span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};
