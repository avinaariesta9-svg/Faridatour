import React from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  MessageCircle,
  Compass,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface PanduanEdukasiPageProps {
  onBackHome: () => void;
  onOpenBlog?: () => void;
}

export const PanduanEdukasiPage: React.FC<PanduanEdukasiPageProps> = ({
  onBackHome,
  onOpenBlog,
}) => {
  const { siteConfig, services } = useCms();
  const panduanItems = services.filter((s) => s.kind === 'panduan');

  const waUrlDefault = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum ${siteConfig.ownerName}, saya baru membaca Panduan Edukasi Umroh & Haji dan ingin berkonsultasi.`
  )}`;

  const scrollToTopic = (id: string) => {
    const el = document.getElementById(`panduan-topik-${id}`);
    if (el) {
      const offsetPosition = el.getBoundingClientRect().top + window.pageYOffset - 96;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F3] min-h-screen text-[#14221D]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Breadcrumb & Back Link */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 text-xs">
          <div className="flex items-center gap-2 text-[#5C6F67]">
            <button
              type="button"
              onClick={onBackHome}
              className="hover:text-[#064E3B] font-medium transition-colors"
            >
              Beranda
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-semibold">Panduan Edukasi</span>
          </div>

          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 font-semibold text-[#064E3B] hover:text-[#9E7F43] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        {/* Page Header */}
        <div className="bg-white rounded-3xl p-7 sm:p-11 border border-[#C8A96A]/40 shadow-sm mb-10 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] mb-3 font-sans">
            <BookOpen className="w-4 h-4 text-[#065F46]" />
            <span>Bekal Calon Jamaah</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#063B2C] mb-4 leading-tight">
            {siteConfig.panduanTitle}
          </h1>
          <p className="text-sm sm:text-base text-[#44564F] max-w-2xl mx-auto leading-relaxed font-light mb-7">
            {siteConfig.panduanDesc}
          </p>

          {/* Quick Topic Jump Navigation */}
          <div className="flex flex-wrap items-center justify-center gap-2.5 pt-5 border-t border-[#E5DEC9]">
            {panduanItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToTopic(item.id)}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FAF8F3] hover:bg-[#064E3B] text-[#063B2C] hover:text-white border border-[#C8A96A]/40 text-xs font-semibold transition-all text-left"
              >
                <span className="text-[#9E7F43] font-bold tabular-nums">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <span>{item.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Full Educational Guide Cards */}
        <div className="space-y-7">
          {panduanItems.map((item, idx) => (
            <article
              key={item.id}
              id={`panduan-topik-${item.id}`}
              className="bg-white rounded-3xl p-6 sm:p-9 border border-[#E5DEC9] hover:border-[#C8A96A]/65 shadow-2xs transition-colors"
            >
              <div className="flex items-start gap-4 mb-5">
                <span className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#064E3B] to-[#059669] text-[#DFC793] border border-[#C8A96A]/50 flex items-center justify-center font-bold text-sm shrink-0 tabular-nums mt-0.5">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <div>
                  <span className="text-[11px] font-semibold uppercase tracking-[0.15em] text-[#9E7F43] block mb-1">
                    {item.category}
                  </span>
                  <h2 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] leading-snug">
                    {item.title}
                  </h2>
                </div>
              </div>

              <p className="text-sm sm:text-base text-[#44564F] mb-6 leading-relaxed font-light">
                {item.summary}
              </p>

              <div className="space-y-3.5 bg-[#FAF8F3] p-5 sm:p-6 rounded-2xl border border-[#C8A96A]/25 text-sm text-[#35463F]">
                {item.points.map((dt, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-[#065F46] shrink-0 mt-1" />
                    <span className="leading-relaxed">{dt}</span>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-4 border-t border-[#E5DEC9] flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-[#5C6F67]">
                  Ingin berdiskusi lebih detail mengenai poin ini?
                </span>
                <a
                  href={waUrlDefault}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:text-[#9E7F43] transition-colors"
                >
                  <span>Tanya {siteConfig.ownerName} via WA</span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#C8A96A]" />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Verification Warning Notice */}
        <div className="mt-10 p-6 sm:p-8 bg-amber-50/70 text-[#44564F] rounded-3xl border border-amber-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5 shadow-2xs">
          <div className="flex items-start gap-3.5">
            <AlertTriangle className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm leading-relaxed text-amber-950">
              <strong className="font-semibold block mb-1">Penting untuk Diverifikasi:</strong>
              Regulasi visa, aturan vaksinasi, serta batasan usia dapat diperbarui sewaktu-waktu
              oleh Kementerian Agama RI dan Kementerian Haji &amp; Umrah Kerajaan Saudi Arabia.
              Pastikan selalu memverifikasi ketentuan terbaru saat Anda bersiap mendaftar.
            </p>
          </div>
        </div>

        {/* Bottom Consultation & Blog CTA */}
        <div className="mt-10 p-8 sm:p-10 bg-gradient-to-br from-[#063B2C] to-[#04281E] text-white rounded-3xl border border-[#C8A96A]/45 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DFC793] mb-2">
              <Compass className="w-3.5 h-3.5" />
              <span>Pendampingan Netral di {siteConfig.cityLabel}</span>
            </div>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold mb-2">
              Siap Berkonsultasi Tentang Rencana Ibadah?
            </h3>
            <p className="text-xs sm:text-sm text-[#D4DFDA] font-light max-w-xl leading-relaxed">
              Diskusikan kesiapan dokumen, pengecekan legalitas biro travel Kemenag, atau estimasi
              biaya wajar langsung bersama {siteConfig.ownerName}.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <a
              href={waUrlDefault}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-110 text-white border border-[#C8A96A]/50 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>Tanya Gratis via WhatsApp</span>
            </a>
            {onOpenBlog && (
              <button
                type="button"
                onClick={onOpenBlog}
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-white/10 hover:bg-white/20 text-[#FAF8F3] border border-[#C8A96A]/40 font-semibold text-xs uppercase tracking-wider rounded-full transition-all whitespace-nowrap"
              >
                <span>Lihat Blog Artikel</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
