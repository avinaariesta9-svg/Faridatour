import React, { useState } from 'react';
import { X, ArrowRight, MessageCircle, ZoomIn } from 'lucide-react';
import { useCms } from '../../context/CmsContext';
import { CmsMediaItem } from '../../data/defaultCmsContent';

interface TipsArtikelSectionProps {
  onOpenArticle: (articleId: string) => void;
  onOpenBlog: () => void;
}

export const TipsArtikelSection: React.FC<TipsArtikelSectionProps> = ({
  onOpenArticle,
  onOpenBlog,
}) => {
  const { siteConfig, baitullahMedia, articles } = useCms();
  const [selectedPhoto, setSelectedPhoto] = useState<CmsMediaItem | null>(null);

  const waUrlExact = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  // Maksimal 3 artikel pilihan di beranda
  const featuredArticles = articles.filter((a) => a.featured).slice(0, 3);

  const getColSpanClass = (idx: number) => {
    if (idx === 0) return 'md:col-span-7 h-72 sm:h-88';
    if (idx === 1) return 'md:col-span-5 h-72 sm:h-88';
    return 'md:col-span-4 h-64 sm:h-72';
  };

  return (
    <div id="galeri" className="py-24 sm:py-28 bg-[#FAF8F3] border-b border-[#C8A96A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Galeri Dokumentasi Jamaah Berbentuk Grid Modern */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#065F46] block mb-2.5 font-sans">
            Galeri Dokumentasi Jamaah &amp; Tanah Suci
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#063B2C] font-bold mb-4">
            {siteConfig.galeriHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#44564F] leading-relaxed font-light">
            {siteConfig.galeriDesc}
          </p>
        </div>

        {/* Modern Bento Grid Gallery */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 mb-20">
          {baitullahMedia.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setSelectedPhoto(photo)}
              className={`${getColSpanClass(idx)} relative rounded-3xl overflow-hidden shadow-sm border border-[#C8A96A]/45 bg-[#04281E] group text-left focus:outline-none focus:ring-2 focus:ring-[#065F46]`}
            >
              <img
                src={photo.imageUrl}
                alt={photo.alt}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width="1200"
                height="900"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/92 via-[#04281E]/25 to-transparent" />
              <div className="absolute top-4 right-4 w-9 h-9 rounded-full bg-black/35 backdrop-blur-xs border border-[#DFC793]/40 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <ZoomIn className="w-4 h-4 text-[#DFC793]" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                {photo.locationOrLabel && (
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#DFC793] font-semibold block mb-1">
                    {photo.locationOrLabel}
                  </span>
                )}
                <h3 className="font-serif-luxury text-xl sm:text-2xl font-bold leading-snug">
                  {photo.title}
                </h3>
              </div>
            </button>
          ))}
        </div>

        {/* Artikel Pilihan Header (Maksimal 3 Artikel) */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block font-sans mb-1">
              Bacaan Ringkas Jamaah
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#063B2C]">
              Artikel Pilihan
            </h3>
          </div>

          <button
            type="button"
            onClick={onOpenBlog}
            className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46] hover:text-[#9E7F43] transition-colors self-start sm:self-auto"
          >
            <span>Lihat Semua Artikel di Blog</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Maximal 3 Featured Articles: Thumbnail, Title & Baca Selengkapnya */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-14">
          {featuredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-2xs hover:shadow-md hover:border-[#C8A96A]/65 transition-all flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#04281E] focus:outline-none"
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
                  <div className="flex items-center gap-2 text-xs text-[#5C6F67] mb-2.5">
                    <span className="font-semibold text-[#065F46]">{art.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{art.readTime}</span>
                  </div>

                  <h4 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#063B2C] leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="text-left hover:text-[#059669] transition-colors focus:outline-none"
                    >
                      {art.title}
                    </button>
                  </h4>
                </div>
              </div>

              <div className="px-6 pb-6 pt-3 border-t border-[#EFE9D8]">
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#065F46] hover:text-[#9E7F43] transition-colors"
                >
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>

        {/* Global CTA WhatsApp on Artikel Section */}
        <div className="bg-gradient-to-r from-[#063B2C] to-[#04281E] text-white rounded-3xl p-7 sm:p-10 border border-[#C8A96A]/45 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs uppercase tracking-[0.2em] text-[#DFC793] font-semibold block font-sans">
              Pusat Edukasi {siteConfig.cityLabel}
            </span>
            <h4 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              Punya Pertanyaan Seputar Umroh &amp; Haji?
            </h4>
            <p className="text-xs sm:text-sm text-[#D4DFDA] font-light">
              {siteConfig.ownerName} siap berdiskusi dan membantu memverifikasi ketentuan terbaru langsung via WhatsApp.
            </p>
          </div>

          <a
            href={waUrlExact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-[#059669] to-[#10B981] border border-[#DFC793]/55 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 active:scale-98 transition-all shadow-md whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC793]" />
            <span>TANYA GRATIS VIA WHATSAPP</span>
          </a>
        </div>

      </div>

      {/* Photo Lightbox Modal */}
      {selectedPhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xs"
          onClick={() => setSelectedPhoto(null)}
        >
          <div
            className="bg-[#04281E] rounded-3xl max-w-4xl w-full overflow-hidden relative shadow-2xl border border-[#C8A96A]/50"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedPhoto(null)}
              className="absolute top-4 right-4 z-10 p-2 bg-black/50 text-white hover:text-[#DFC793] rounded-full transition-colors"
              aria-label="Tutup pratinjau foto"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="aspect-[16/10] w-full bg-[#04281E]">
              <img
                src={selectedPhoto.imageUrl}
                alt={selectedPhoto.alt}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="p-5 sm:p-6 bg-[#063B2C] text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#C8A96A]/30">
              <div>
                {selectedPhoto.locationOrLabel && (
                  <span className="text-[11px] uppercase tracking-[0.18em] text-[#DFC793] font-semibold block">
                    {selectedPhoto.locationOrLabel}
                  </span>
                )}
                <h4 className="font-serif-luxury text-xl sm:text-2xl font-bold">
                  {selectedPhoto.title}
                </h4>
              </div>
              <a
                href={waUrlExact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#059669] to-[#10B981] text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full whitespace-nowrap"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                <span>Konsultasi via WA</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
