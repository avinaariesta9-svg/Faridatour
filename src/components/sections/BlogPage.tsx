import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, AlertCircle, BookOpen, MessageCircle } from 'lucide-react';
import { ArticleItem } from '../../data/articles';
import { useCms } from '../../context/CmsContext';

interface BlogPageProps {
  onOpenArticle: (articleId: string) => void;
  onBackHome: () => void;
}

export const BlogPage: React.FC<BlogPageProps> = ({ onOpenArticle, onBackHome }) => {
  const { articles, siteConfig } = useCms();
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');

  const waUrlExact = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const categories = [
    'Semua',
    'Tips Umroh',
    'Informasi Haji',
    'Persiapan Keberangkatan',
    'Edukasi Keuangan'
  ];

  const filteredArticles: ArticleItem[] = selectedCategory === 'Semua'
    ? articles
    : articles.filter((a) => a.category === selectedCategory);

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F3] min-h-screen text-[#14221D]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Breadcrumb */}
        <div className="mb-8">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#064E3B] hover:text-[#9E7F43] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Beranda</span>
          </button>
        </div>

        {/* Blog Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#065F46] mb-3 font-sans">
            <BookOpen className="w-4 h-4 text-[#C8A96A]" />
            <span>Blog &amp; Katalog Edukasi · Farida Tour Travel</span>
          </div>
          <h1 className="font-serif-luxury text-3xl sm:text-5xl text-[#063B2C] font-bold mb-4 leading-tight">
            Semua Artikel Informasi Umroh &amp; Haji
          </h1>
          <p className="text-sm sm:text-base text-[#44564F] leading-relaxed font-light">
            Kumpulan lengkap panduan praktis ibadah, persiapan keberangkatan, legalitas biro berizin, serta pengelolaan keuangan syariah bersama Hj. IDA R di Salatiga.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-1.5 p-1.5 bg-white rounded-2xl border border-[#C8A96A]/40 max-w-full overflow-x-auto shadow-2xs mb-12 w-fit">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 sm:px-4 py-2 text-xs font-medium rounded-xl transition-colors whitespace-nowrap shrink-0 ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#065F46] to-[#059669] text-white font-semibold shadow-2xs'
                  : 'text-[#44564F] hover:text-[#063B2C] hover:bg-[#FAF8F3]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* All Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {filteredArticles.map((art) => (
            <article
              key={art.id}
              className="bg-white rounded-3xl overflow-hidden border border-[#E5DEC9] shadow-2xs hover:shadow-lg hover:border-[#C8A96A]/65 transition-all flex flex-col justify-between group"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onOpenArticle(art.id)}
                  className="block w-full aspect-[16/10] overflow-hidden bg-[#04281E] text-left focus:outline-none"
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

                <div className="p-6 sm:p-7">
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2 text-xs text-[#5C6F67]">
                      <span className="font-semibold text-[#065F46]">{art.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{art.readTime}</span>
                    </div>

                    {art.needsVerification && (
                      <span className="text-[11px] text-[#9E7F43] font-medium flex items-center gap-1 shrink-0">
                        <AlertCircle className="w-3.5 h-3.5 text-[#C8A96A]" />
                        <span>Verifikasi</span>
                      </span>
                    )}
                  </div>

                  <h2 className="font-serif-luxury text-xl sm:text-2xl font-bold text-[#063B2C] mb-3 leading-snug">
                    <button
                      type="button"
                      onClick={() => onOpenArticle(art.id)}
                      className="text-left hover:text-[#059669] transition-colors focus:outline-none"
                    >
                      {art.title}
                    </button>
                  </h2>

                  <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed font-light line-clamp-3">
                    {art.snippet}
                  </p>
                </div>
              </div>

              <div className="px-6 sm:px-7 pb-6 pt-4 border-t border-[#EFE9D8] flex items-center justify-between">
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

        {/* Bottom Consultation Strip */}
        <div className="bg-gradient-to-r from-[#063B2C] to-[#04281E] text-white rounded-3xl p-7 sm:p-10 border border-[#C8A96A]/45 shadow-md flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5 text-center md:text-left">
            <span className="text-xs uppercase tracking-[0.2em] text-[#DFC793] font-semibold block font-sans">
              Konsultasi Informasi Salatiga
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white">
              Ada Pertanyaan yang Belum Terjawab?
            </h3>
            <p className="text-xs sm:text-sm text-[#D4DFDA] font-light">
              Hubungi langsung Hj. IDA R via WhatsApp untuk tanya jawab santai dan gratis.
            </p>
          </div>

          <a
            href={waUrlExact}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-7 py-4 bg-gradient-to-r from-[#059669] to-[#10B981] border border-[#DFC793]/55 text-white text-xs font-bold uppercase tracking-widest rounded-full hover:brightness-110 transition-all shadow-md whitespace-nowrap"
          >
            <MessageCircle className="w-4 h-4 text-[#DFC793]" />
            <span>TANYA GRATIS VIA WHATSAPP</span>
          </a>
        </div>

      </div>
    </div>
  );
};
