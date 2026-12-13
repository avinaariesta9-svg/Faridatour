import React from 'react';
import {
  User,
  MessageCircle,
  MapPin,
  CheckCircle2,
  ShieldCheck,
  Wallet,
  FileText,
  Scale,
} from 'lucide-react';
import { SectionId } from '../../types';
import { useCms } from '../../context/CmsContext';
import { trackWhatsAppClick } from '../../lib/analytics';

interface AboutSectionProps {
  onNavigate: (id: SectionId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onNavigate }) => {
  const { siteConfig } = useCms();
  const waDigits = (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <section
      id="tentang"
      className="scroll-mt-20 py-16 sm:py-20 bg-white border-b border-[#E5DEC9]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column: Portrait Frame + Identitas */}
          <div className="lg:col-span-5 flex flex-col items-center text-center">
            <div className="w-52 h-52 sm:w-64 sm:h-64 rounded-full p-2.5 bg-[#FAF9F5] border-2 border-[#C8A96A]/80 shadow-xs flex items-center justify-center mb-5">
              <div className="w-full h-full rounded-full overflow-hidden bg-[#FAF9F5] flex items-center justify-center">
                {siteConfig.aboutProfileImageUrl ? (
                  <img
                    src={siteConfig.aboutProfileImageUrl}
                    alt={`Foto Profil ${siteConfig.ownerName}`}
                    className="w-full h-full object-cover object-top"
                    referrerPolicy="no-referrer"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-[#44564F] p-5 space-y-2">
                    <div className="w-16 h-16 rounded-full bg-[#064E3B] border border-[#C8A96A] flex items-center justify-center text-[#DFC793]">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="text-xs font-semibold text-[#063B2C]">
                      {siteConfig.ownerName}
                    </span>
                    <span className="text-[11px] text-[#44564F] leading-tight">
                      {siteConfig.brandName}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E7F43] font-semibold">
              {siteConfig.ownerRole}
            </span>
            <h3 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#063B2C] mt-1">
              {siteConfig.ownerName}
            </h3>
            <div className="flex items-center gap-1.5 text-xs text-[#44564F] mt-2">
              <MapPin className="w-3.5 h-3.5 text-[#9E7F43]" />
              <span>{siteConfig.ownerCity}</span>
            </div>
          </div>

          {/* Right Column: Profil, Pengalaman, Visi Pelayanan & Legalitas Jujur */}
          <div className="lg:col-span-7">
            <span className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#9E7F43] block mb-2">
              Tentang Kami
            </span>

            <h2 className="font-serif-luxury text-3xl sm:text-4xl text-[#063B2C] font-bold leading-tight mb-5 text-balance">
              {siteConfig.aboutHeading}
            </h2>

            <blockquote className="text-sm sm:text-base text-[#14221D] leading-relaxed font-light py-4 border-y border-[#E5DEC9] mb-7">
              &ldquo;{siteConfig.aboutQuote}&rdquo;
            </blockquote>

            {/* Pengalaman & Visi Pelayanan */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-5 mb-7">
              <div className="flex items-start gap-3">
                <Wallet className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">
                    Transparansi Biaya
                  </h4>
                  <p className="text-xs text-[#44564F] mt-1 leading-relaxed font-light">
                    Membantu calon jamaah memahami komponen biaya riil secara terbuka dan wajar.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <FileText className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">
                    Pengalaman Pendampingan
                  </h4>
                  <p className="text-xs text-[#44564F] mt-1 leading-relaxed font-light">
                    Pendampingan berkas paspor, vaksinasi, dan kesiapan ibadah bagi keluarga di {siteConfig.cityLabel} &amp; sekitarnya.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">
                    Visi Pelayanan Amanah
                  </h4>
                  <p className="text-xs text-[#44564F] mt-1 leading-relaxed font-light">
                    Mengutamakan kejujuran, edukasi sebelum mendaftar, dan kenyamanan calon jamaah.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">
                    Koordinasi Mitra Resmi
                  </h4>
                  <p className="text-xs text-[#44564F] mt-1 leading-relaxed font-light">
                    Bekerja sama dengan biro berizin resmi Kemenag RI serta mitra hotel &amp; transportasi Tanah Suci.
                  </p>
                </div>
              </div>
            </div>

            {/* Legalitas & Transparansi Informasi (Jujur sesuai data yang ada) */}
            <div className="rounded-2xl bg-[#FAF9F5] border border-[#C8A96A]/55 p-4 sm:p-5 mb-7 flex items-start gap-3">
              <Scale className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-[#063B2C] uppercase tracking-wider">
                  Keterangan Layanan &amp; Legalitas
                </h4>
                <p className="text-xs text-[#44564F] mt-1 leading-relaxed font-light">
                  {siteConfig.disclaimerText}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick()}
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#064E3B] hover:bg-[#043628] text-white border border-[#C8A96A] text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-2xs"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                <span>Konsultasi via WhatsApp ({siteConfig.whatsappDisplay})</span>
              </a>
              <button
                type="button"
                onClick={() => onNavigate('kontak')}
                className="text-xs text-[#064E3B] hover:text-[#9E7F43] font-semibold transition-colors"
              >
                Lokasi Konsultasi {siteConfig.cityLabel} &rarr;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
