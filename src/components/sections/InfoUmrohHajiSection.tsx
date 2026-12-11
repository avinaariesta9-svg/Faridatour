import React from 'react';
import {
  Wallet,
  ShieldCheck,
  PiggyBank,
  MessageCircle,
  CheckCircle2,
  Compass,
  BookOpen,
  Building2,
  Calendar,
  ArrowRight,
} from 'lucide-react';
import kabahImg from '../../assets/images/kabah_makkah_mecca_1794477014232.jpg';
import { useCms } from '../../context/CmsContext';
import { BookingHotelTaxiCard } from '../BookingHotelTaxiCard';

interface InfoUmrohHajiSectionProps {
  onSelectTopic?: (topic: string) => void;
  onOpenPanduan?: () => void;
  onOpenFasilitas?: () => void;
}

export const InfoUmrohHajiSection: React.FC<InfoUmrohHajiSectionProps> = ({
  onSelectTopic,
  onOpenPanduan,
  onOpenFasilitas,
}) => {
  const { siteConfig, services } = useCms();

  const waUrlDefault = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const paketCards = services.filter((s) => s.kind === 'program');
  const layananCards = services.filter((s) => s.kind === 'layanan');

  const getLayananIcon = (idx: number) => {
    if (idx % 3 === 0) return Wallet;
    if (idx % 3 === 1) return ShieldCheck;
    return PiggyBank;
  };

  return (
    <div className="py-24 sm:py-28 bg-white border-b border-[#C8A96A]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-[#065F46] mb-3 font-sans">
            <Compass className="w-4 h-4 text-[#C8A96A]" />
            <span>Paket Umroh &amp; Haji · Layanan &amp; Panduan Edukatif</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-[#063B2C] font-bold mb-5 leading-tight">
            {siteConfig.paketHeading}
          </h2>
          <p className="text-sm sm:text-base text-[#44564F] leading-relaxed font-light">
            {siteConfig.paketDesc}
          </p>
        </div>

        {/* 1. KARTU PAKET UMROH & HAJI DENGAN FOTO, HARGA, DURASI & TOMBOL DAFTAR */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7F43] block font-sans mb-1">
                Pilihan Informasi Program
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-4xl font-bold text-[#063B2C]">
                Program Umroh &amp; Haji
              </h3>
            </div>
            <span className="text-xs text-[#5C6F67] hidden sm:block">
              Rincian Resmi Travel Berizin Kementerian Agama
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {paketCards.map((paket) => (
              <div
                key={paket.id}
                className="bg-[#FAF8F3] rounded-3xl overflow-hidden border border-[#C8A96A]/40 shadow-2xs hover:shadow-lg transition-all flex flex-col justify-between group"
              >
                <div>
                  {/* Package Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden relative bg-[#063B2C]">
                    <img
                      src={paket.imageUrl || kabahImg}
                      alt={paket.imageAlt || paket.title}
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      width="1200"
                      height="900"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#04281E]/70 via-transparent to-transparent" />
                    <span className="absolute bottom-3.5 left-5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#DFC793]">
                      {paket.category}
                    </span>
                  </div>

                  {/* Card Body */}
                  <div className="p-7">
                    <h4 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mb-2.5 leading-snug">
                      {paket.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed mb-5 font-light">
                      {paket.summary}
                    </p>

                    {/* Structured Cost & Duration Details */}
                    {(paket.priceLabel || paket.durationLabel) && (
                      <div className="bg-white rounded-2xl p-4 border border-[#E5DEC9] space-y-2.5 mb-5 text-xs">
                        {paket.priceLabel && (
                          <div className="flex items-start justify-between gap-3 pb-2.5 border-b border-[#EFE9D8]">
                            <span className="text-[#5C6F67] flex items-center gap-1.5 shrink-0">
                              <Wallet className="w-3.5 h-3.5 text-[#9E7F43]" />
                              <span>Estimasi Biaya</span>
                            </span>
                            <span className="font-semibold text-[#063B2C] text-right tabular-nums">
                              {paket.priceLabel}
                            </span>
                          </div>
                        )}
                        {paket.durationLabel && (
                          <div className="flex items-start justify-between gap-3">
                            <span className="text-[#5C6F67] flex items-center gap-1.5 shrink-0">
                              <Calendar className="w-3.5 h-3.5 text-[#065F46]" />
                              <span>Durasi Program</span>
                            </span>
                            <span className="font-semibold text-[#063B2C] text-right tabular-nums">
                              {paket.durationLabel}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <div className="space-y-2 text-xs text-[#44564F]">
                      {paket.points.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#065F46] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="px-7 pb-7 pt-2 space-y-2.5">
                  <button
                    type="button"
                    onClick={() => onSelectTopic?.(paket.title)}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-xs"
                  >
                    <span>Daftar Konsultasi</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#DFC793]" />
                  </button>
                  <a
                    href={`https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
                      `Assalamu'alaikum ${siteConfig.ownerName}, saya ingin bertanya mengenai rincian biaya & jadwal ${paket.title}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-1.5 py-2 text-[11px] font-semibold text-[#064E3B] hover:text-[#9E7F43] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>Tanya Rincian via WhatsApp</span>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 2. KARTU LAYANAN KONSULTASI */}
        <div className="mb-24">
          <div className="flex items-center justify-between mb-10">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7F43] block font-sans mb-1">
                Fasilitas Konsultasi
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C]">
                Layanan Informasi Utama
              </h3>
            </div>
            <span className="text-xs text-[#5C6F67] hidden sm:block">
              Konsultasi Santai Bersama {siteConfig.ownerName}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {layananCards.map((card, idx) => {
              const IconComp = getLayananIcon(idx);
              return (
                <div
                  key={card.id}
                  className="bg-[#FAF8F3] rounded-3xl p-8 border border-[#C8A96A]/35 shadow-2xs hover:shadow-md hover:border-[#065F46]/45 transition-all flex flex-col justify-between group"
                >
                  <div>
                    <div className="w-12 h-12 rounded-2xl bg-[#064E3B] border border-[#C8A96A]/45 text-[#DFC793] flex items-center justify-center mb-6 group-hover:scale-105 transition-transform shadow-2xs">
                      <IconComp className="w-6 h-6" />
                    </div>

                    <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9E7F43] block mb-1.5">
                      {card.category}
                    </span>

                    <h4 className="font-serif-luxury text-2xl font-bold text-[#063B2C] mb-3 leading-snug">
                      {card.title}
                    </h4>

                    <p className="text-xs sm:text-sm text-[#44564F] leading-relaxed mb-6 font-light">
                      {card.summary}
                    </p>

                    <div className="space-y-2.5 pt-5 border-t border-[#C8A96A]/25 text-xs text-[#44564F]">
                      {card.points.map((pt, i) => (
                        <div key={i} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#065F46] shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#E5DEC9]">
                    <a
                      href={waUrlDefault}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/40 font-bold text-xs uppercase tracking-wider rounded-full transition-all text-center shadow-2xs"
                    >
                      <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                      <span>TANYA GRATIS VIA WHATSAPP</span>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 3. RINGKASAN MENUJU HALAMAN PANDUAN & HALAMAN HOTEL & TRANSPORTASI */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <div className="bg-[#FAF8F3] rounded-3xl p-8 sm:p-10 border border-[#C8A96A]/45 shadow-2xs text-center flex flex-col justify-between items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7F43] mb-2 font-sans">
                <BookOpen className="w-4 h-4 text-[#065F46]" />
                <span>Bekal Calon Jamaah</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mb-3">
                {siteConfig.panduanTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#44564F] max-w-md mx-auto mb-7 leading-relaxed font-light">
                {siteConfig.panduanDesc}
              </p>
            </div>
            <a
              href="#panduan"
              onClick={(e) => {
                e.preventDefault();
                onOpenPanduan?.();
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm"
            >
              <span>Baca Panduan Selengkapnya</span>
              <ArrowRight className="w-4 h-4 text-[#DFC793]" />
            </a>
          </div>

          <div className="bg-[#FAF8F3] rounded-3xl p-8 sm:p-10 border border-[#C8A96A]/45 shadow-2xs text-center flex flex-col justify-between items-center">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#9E7F43] mb-2 font-sans">
                <Building2 className="w-4 h-4 text-[#065F46]" />
                <span>Dokumentasi Fasilitas</span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-[#063B2C] mb-3">
                {siteConfig.fasilitasTitle}
              </h3>
              <p className="text-xs sm:text-sm text-[#44564F] max-w-md mx-auto mb-7 leading-relaxed font-light">
                {siteConfig.fasilitasDesc}
              </p>
            </div>
            <a
              href="#fasilitas"
              onClick={(e) => {
                e.preventDefault();
                onOpenFasilitas?.();
              }}
              className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 bg-gradient-to-r from-[#065F46] to-[#059669] hover:brightness-110 text-white border border-[#C8A96A]/45 text-xs font-bold uppercase tracking-wider rounded-full transition-all shadow-sm"
            >
              <span>Lihat Fasilitas</span>
              <ArrowRight className="w-4 h-4 text-[#DFC793]" />
            </a>
          </div>
        </div>

        {/* 4. BOOKING HOTEL & TAXI MAKKAH - MADINAH */}
        <div className="mt-10">
          <BookingHotelTaxiCard />
        </div>

      </div>
    </div>
  );
};
