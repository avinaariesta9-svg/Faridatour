import React from 'react';
import { ArrowLeft, ArrowRight, AlertCircle, CheckCircle, MessageCircle, BookOpen } from 'lucide-react';
import { ArticleItem } from '../../data/articles';
import { useCms } from '../../context/CmsContext';

interface ArticleDetailPageProps {
  articleId: string;
  onOpenArticle: (articleId: string) => void;
  onOpenBlog: () => void;
  onBackHome: () => void;
}

export const ArticleDetailPage: React.FC<ArticleDetailPageProps> = ({
  articleId,
  onOpenArticle,
  onOpenBlog,
  onBackHome,
}) => {
  const { articles, siteConfig } = useCms();

  const article: ArticleItem =
    articles.find((a) => a.id === articleId) || articles[0];

  const relatedArticles = articles
    .filter((a) => a.id !== article.id)
    .slice(0, 3);

  const waUrlArticle = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu'alaikum ${siteConfig.ownerName}, saya baru membaca artikel "${article.title}" dan ingin berkonsultasi lebih lanjut.`
  )}`;

  return (
    <div className="pt-28 sm:pt-32 pb-24 bg-[#FAF8F3] min-h-screen text-[#14221D]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb & Navigation */}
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
            <button
              type="button"
              onClick={onOpenBlog}
              className="hover:text-[#064E3B] font-medium transition-colors"
            >
              Blog
            </button>
            <span aria-hidden="true">/</span>
            <span className="text-[#064E3B] font-semibold truncate max-w-[200px] sm:max-w-xs">
              {article.category}
            </span>
          </div>

          <button
            type="button"
            onClick={onOpenBlog}
            className="inline-flex items-center gap-1.5 font-semibold text-[#064E3B] hover:text-[#9E7F43] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Semua Artikel Blog</span>
          </button>
        </div>

        {/* Main Article Container */}
        <article className="bg-white rounded-3xl overflow-hidden border border-[#C8A96A]/40 shadow-sm mb-16">
          {/* Article Hero Image */}
          <div className="aspect-[16/9] w-full bg-[#04281E] overflow-hidden relative">
            <img
              src={article.image}
              alt={article.imageAlt}
              className="w-full h-full object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/60 via-transparent to-transparent" />
          </div>

          <div className="p-7 sm:p-11">
            {/* Metadata */}
            <div className="flex items-center gap-2.5 text-xs text-[#065F46] font-semibold mb-4">
              <span>{article.category}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#5C6F67] font-normal">{article.readTime}</span>
            </div>

            <h1 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#063B2C] mb-6 leading-tight text-balance">
              {article.title}
            </h1>

            {article.needsVerification && (
              <div className="p-4 bg-amber-50 rounded-2xl border border-amber-200 mb-7 flex items-start gap-3 text-xs sm:text-sm text-amber-900">
                <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong className="block font-semibold">Catatan Verifikasi Resmi:</strong>
                  <span>{article.verificationNote || 'Informasi ini perlu selalu diverifikasi dengan ketentuan resmi Kemenag RI / Kedutaan Arab Saudi terkini.'}</span>
                </div>
              </div>
            )}

            {/* Summary Box */}
            <div className="p-6 bg-[#FAF8F3] rounded-2xl border border-[#C8A96A]/35 mb-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-[#9E7F43] mb-3 font-sans">
                Ringkasan Poin Penting
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-[#44564F]">
                {article.keyPoints.map((pt, i) => (
                  <li key={i} className="flex items-start gap-2.5">
                    <CheckCircle className="w-4 h-4 text-[#065F46] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{pt}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Full Editorial Prose */}
            <div className="text-sm sm:text-base text-[#35463F] leading-relaxed whitespace-pre-line font-normal mb-10">
              {article.content}
            </div>

            {/* Consultation Action */}
            <div className="pt-7 border-t border-[#E5DEC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-semibold text-[#063B2C] block">
                  Masih ada pertanyaan terkait topik ini?
                </span>
                <span className="text-xs text-[#5C6F67]">
                  Diskusikan langsung dengan Hj. IDA R di Salatiga tanpa biaya.
                </span>
              </div>

              <a
                href={waUrlArticle}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-xs whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                <span>Konsultasi via WhatsApp</span>
              </a>
            </div>
          </div>
        </article>

        {/* Other Articles Suggestions */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#065F46]" />
              <h3 className="font-serif-luxury text-2xl font-bold text-[#063B2C]">
                Baca Artikel Lainnya
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenBlog}
              className="text-xs font-bold uppercase tracking-wider text-[#065F46] hover:text-[#9E7F43] transition-colors"
            >
              Lihat Semua →
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedArticles.map((rel) => (
              <button
                key={rel.id}
                type="button"
                onClick={() => onOpenArticle(rel.id)}
                className="bg-white rounded-2xl overflow-hidden border border-[#E5DEC9] hover:border-[#C8A96A]/65 shadow-2xs hover:shadow-md transition-all text-left flex flex-col justify-between group"
              >
                <div>
                  <div className="aspect-[16/10] w-full overflow-hidden bg-[#04281E]">
                    <img
                      src={rel.image}
                      alt={rel.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[11px] font-semibold text-[#065F46] block mb-1">
                      {rel.category}
                    </span>
                    <h4 className="font-serif-luxury text-lg font-bold text-[#063B2C] leading-snug line-clamp-2">
                      {rel.title}
                    </h4>
                  </div>
                </div>
                <div className="px-4 pb-4 pt-1 flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#9E7F43]">
                  <span>Baca Selengkapnya</span>
                  <ArrowRight className="w-3 h-3" />
                </div>
              </button>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
