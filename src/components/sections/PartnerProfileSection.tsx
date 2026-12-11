import React from 'react';
import {
  Building2,
  Car,
  Handshake,
  MessageCircle,
  PlaneLanding,
  Info,
  User,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useCms } from '../../context/CmsContext';

export const PartnerProfileSection: React.FC = () => {
  const { siteConfig } = useCms();

  const waNumber = siteConfig.hotelTaxiWhatsappNumber || '966567744379';
  const waDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';
  const waHref = `https://wa.me/${waNumber}`;

  const partnerServices = [
    {
      icon: Building2,
      text: 'Booking hotel di Makkah dan Madinah.',
    },
    {
      icon: Car,
      text: 'Booking taxi dan transportasi jamaah.',
    },
    {
      icon: PlaneLanding,
      text: 'Layanan penjemputan dan pengantaran jamaah.',
    },
    {
      icon: Info,
      text: 'Bantuan informasi perjalanan dan akomodasi selama di Tanah Suci.',
    },
  ];

  return (
    <div id="mitra-agen" className="py-20 sm:py-24 bg-white text-[#141414] border-b border-[#C8A96A]/35">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-14">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0D0D0D] border border-[#C8A96A]/60 text-[#DFC793] text-[11px] font-semibold uppercase tracking-[0.2em] mb-4">
            <Handshake className="w-3.5 h-3.5 text-[#DFC793]" />
            <span>Mitra Agen Travel Resmi</span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-bold text-[#0D0D0D] leading-tight">
            Profil Mitra Layanan Tanah Suci
          </h2>
          <p className="text-xs sm:text-sm text-[#4A4A4A] mt-3 leading-relaxed max-w-2xl mx-auto font-light">
            Bekerja sama secara resmi bersama <strong className="text-[#0D0D0D]">{siteConfig.brandName}</strong> untuk mendukung kelancaran reservasi hotel serta transportasi jamaah selama berada di Makkah dan Madinah.
          </p>
        </div>

        {/* Black, White & Soft Gold High-Class Card */}
        <div className="bg-[#FAF8F3] rounded-3xl border border-[#C8A96A]/55 shadow-md overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Column: Black & Gold Partner Identity Card */}
            <div className="lg:col-span-5 bg-gradient-to-b from-[#141414] to-[#0A0A0A] text-white p-8 sm:p-10 flex flex-col items-center justify-center text-center relative border-b lg:border-b-0 lg:border-r border-[#C8A96A]/45">
              <div className="absolute top-0 right-0 w-44 h-44 bg-[#C8A96A]/10 rounded-full blur-3xl pointer-events-none" />

              {/* Real Profile Photo Frame (No Fake/Stock Faces) */}
              <div className="relative w-44 h-52 sm:w-52 sm:h-60 rounded-2xl border border-[#C8A96A]/70 overflow-hidden bg-[#1B1B1B] flex flex-col items-center justify-center p-4 mb-6 shadow-inner">
                {siteConfig.partnerProfileImageUrl ? (
                  <img
                    src={siteConfig.partnerProfileImageUrl}
                    alt="Foto Profil H ASHRAF B - Agen Travel & Mitra Layanan Tanah Suci"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-center space-y-2.5">
                    <div className="w-16 h-16 rounded-full bg-[#0D0D0D] border border-[#C8A96A]/75 flex items-center justify-center text-[#DFC793]">
                      <User className="w-8 h-8" />
                    </div>
                    <span className="font-serif-luxury text-lg font-bold tracking-wider text-white">
                      H ASHRAF B
                    </span>
                    <span className="text-[11px] text-[#C8A96A] max-w-[175px] leading-tight">
                      Foto profil asli mitra dapat diunggah melalui Dashboard CMS Admin
                    </span>
                  </div>
                )}
              </div>

              <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-[#DFC793] mb-1.5">
                Mitra Layanan Resmi
              </span>
              <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold tracking-wide text-white">
                H ASHRAF B
              </h3>
              <p className="text-xs sm:text-sm text-[#E5E0D5] mt-1.5 font-light">
                Agen Travel &amp; Mitra Layanan Tanah Suci
              </p>

              <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#C8A96A]/40 text-[11px] text-[#DFC793]">
                <Building2 className="w-3.5 h-3.5" />
                <span>Hotel Makkah &amp; Madinah</span>
                <span aria-hidden="true">·</span>
                <Car className="w-3.5 h-3.5" />
                <span>Taxi Jamaah</span>
              </div>
            </div>

            {/* Right Column: Services & Direct Booking WhatsApp */}
            <div className="lg:col-span-7 bg-white p-7 sm:p-10 lg:p-12 flex flex-col justify-between space-y-7">
              <div className="space-y-6">
                {/* Explicit Partner Role Clarification */}
                <div className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF8F3] border border-[#C8A96A]/45">
                  <ShieldCheck className="w-5 h-5 text-[#9E7F43] shrink-0 mt-0.5" />
                  <p className="text-xs sm:text-sm text-[#2A2A2A] leading-relaxed">
                    <strong className="text-[#0D0D0D]">H ASHRAF B</strong> merupakan mitra dan agen layanan travel resmi yang bekerja sama dengan <strong className="text-[#0D0D0D]">{siteConfig.brandName}</strong> untuk layanan akomodasi dan transportasi di Tanah Suci.
                  </p>
                </div>

                {/* Layanan List */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#9E7F43] block mb-4">
                    Layanan:
                  </span>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {partnerServices.map((srv, idx) => {
                      const Icon = srv.icon;
                      return (
                        <div
                          key={idx}
                          className="flex items-start gap-3 p-4 rounded-2xl bg-[#FAF8F3] border border-[#E6DEC8] hover:border-[#C8A96A] transition-colors"
                        >
                          <div className="w-9 h-9 rounded-xl bg-[#0D0D0D] border border-[#C8A96A]/65 text-[#DFC793] flex items-center justify-center shrink-0">
                            <Icon className="w-4 h-4" />
                          </div>
                          <span className="text-xs sm:text-sm text-[#1F1F1F] leading-snug font-medium">
                            {srv.text}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Kontak Booking & CTA */}
              <div className="pt-6 border-t border-[#E6DEC8] flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="space-y-1">
                  <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9E7F43] block">
                    Kontak Booking
                  </span>
                  <div className="flex items-center gap-2 text-[#0D0D0D]">
                    <Phone className="w-4 h-4 text-[#9E7F43] shrink-0" />
                    <span className="text-xs text-[#555555]">WhatsApp:</span>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base sm:text-lg font-bold text-[#0D0D0D] hover:text-[#9E7F43] transition-colors tabular-nums"
                    >
                      {waDisplay}
                    </a>
                  </div>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#0D0D0D] hover:bg-[#1E1E1E] text-white border border-[#C8A96A] font-bold text-xs uppercase tracking-widest rounded-full transition-all shadow-md active:scale-99 whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#DFC793]" />
                  <span>HUBUNGI AGEN VIA WHATSAPP</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
