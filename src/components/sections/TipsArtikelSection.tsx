import React from 'react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { useCms } from '../../context/CmsContext';

interface TipsArtikelSectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenBlog: () => void;
}

export const TipsArtikelSection: React.FC<TipsArtikelSectionProps> = ({
  onOpenArticle,
  onOpenBlog,
}) => {
  const { siteConfig, articles } = useCms();

  const waUrlExact = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const featuredArticles = articles.filter((a) => a.featured).slice(0, 3);

  return (
    <div id="artikel" className="py-20 sm:py-24 bg-[#F7F7F5] border-b border-[#E5E5E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-[#9E7F43] block mb-1.5">
              Bacaan Ringkas Jamaah
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-bold text-[#0D0D0D]">
              Artikel &amp; Informasi
            </h2>
          </div>

          <button
            type="button"
            onClick={onOpenBlog}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:text-[#9E7F43] transition-colors self-start sm:self-auto"
          >
            <span>Lihat Semua Artikel</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Maximal 3 Featured Articles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {featuredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-2xl overflow-hidden border border-[#E5E5E5] shadow-2xs hover:shadow-md hover:border-[#C8A96A] transition-all flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#111111] focus:outline-none"
                >
                  <img
                    src={art.image}
                    alt={art.imageAlt}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                  />
                </button>

                <div className="p-6">
                  <div className="flex items-center gap-2 text-xs text-[#666666] mb-2.5">
                    <span className="font-semibold text-[#9E7F43]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#0D0D0D] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="text-left hover:text-[#9E7F43] transition-colors focus:outline-none"
                    >
                      {art.title}
                    </button>
                  </h3>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#EEEEEE]">
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0D0D0D] hover:text-[#9E7F43] transition-colors"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Clean Minimalist White CTA Strip */}
        <div className="bg-white rounded-2xl p-7 sm:p-10 border border-[#E5E5E5] shadow-2xs flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-[11px] uppercase tracking-[0.2em] text-[#9E7F43] font-semibold block">
              Pusat Edukasi {siteConfig.cityLabel}
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#0D0D0D]">
              Punya Pertanyaan Seputar Umroh &amp; Haji?
            </h3>
            <p className="text-xs sm:text-sm text-[#555555] font-light">
              {siteConfig.ownerName} siap berdiskusi dan membantu memverifikasi ketentuan terbaru langsung via WhatsApp.
            </p>
          </div>

          <a
            href={waUrlExact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[#0D0D0D] hover:bg-[#222222] border border-[#C8A96A] text-white text-xs font-bold uppercase tracking-widest rounded-full transition-all shadow-2xs whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC793]" />
            <span>TANYA GRATIS VIA WHATSAPP</span>
          </a>
        </div>
      </div>
    </div>
  );
};
