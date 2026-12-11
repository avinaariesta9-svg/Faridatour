import React from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const { siteConfig } = useCms();

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const partnerWaDisplay = siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379';
  const partnerName = siteConfig.hotelTaxiContactName || 'H ASHRAF B';
  const waUrlPartner = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${partnerName}, saya ingin booking Hotel & Taxi Makkah–Madinah melalui ${siteConfig.brandName}.`
  )}`;

  const waUrlOwner = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  const scrollToElement = (elementId: string, sectionFallback: SectionId) => {
    const el = document.getElementById(elementId);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
      return;
    }
    onNavigate(sectionFallback);
  };

  return (
    <footer
      id="kontak"
      className="bg-[#0D0D0D] text-[#E5E5E5] border-t-2 border-[#C8A96A]/55 pt-16 pb-12 text-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Informasi & Media Sosial */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo theme="dark" size="md" />

            <p className="text-[#CCCCCC] text-xs sm:text-sm leading-relaxed font-light">
              {siteConfig.tagline} Layanan akomodasi hotel, armada taxi Makkah–Madinah, serta pendampingan informasi perjalanan bersama{' '}
              <strong className="text-white">{siteConfig.ownerName}</strong>.
            </p>

            <div className="pt-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC793] block mb-2.5">
                Media Sosial
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={waUrlPartner}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Booking Farida Tour & Travel"
                  className="w-9 h-9 rounded-full bg-[#181818] border border-[#C8A96A]/45 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram Farida Tour & Travel"
                  className="w-9 h-9 rounded-full bg-[#181818] border border-[#C8A96A]/45 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook Farida Tour & Travel"
                  className="w-9 h-9 rounded-full bg-[#181818] border border-[#C8A96A]/45 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
                >
                  <Facebook className="w-4 h-4" />
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube Farida Tour & Travel"
                  className="w-9 h-9 rounded-full bg-[#181818] border border-[#C8A96A]/45 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#0D0D0D] flex items-center justify-center transition-colors"
                >
                  <Youtube className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Column 2: Navigasi Single-Page */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Menu
            </h4>
            <ul className="space-y-2.5 text-[#CCCCCC]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('beranda')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Layanan Hotel &amp; Taxi
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToElement('banner', 'layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Booking 24 Jam
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('galeri')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Galeri Foto
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToElement('layanan-unggulan', 'layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Layanan Unggulan
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Kontak Booking & Konsultasi */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Kontak Booking
            </h4>
            <div className="space-y-3 text-[#CCCCCC]">
              <div>
                <span className="text-[11px] text-[#999999] block">
                  Booking Hotel &amp; Taxi ({partnerName})
                </span>
                <a
                  href={waUrlPartner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#DFC793] font-semibold mt-0.5 tabular-nums"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>{partnerWaDisplay}</span>
                </a>
              </div>

              <div>
                <span className="text-[11px] text-[#999999] block">
                  Konsultasi Informasi ({siteConfig.ownerName})
                </span>
                <a
                  href={waUrlOwner}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#DFC793] font-semibold mt-0.5 tabular-nums"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>
              </div>

              <div>
                <span className="text-[11px] text-[#999999] block">Email</span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#DFC793] mt-0.5"
                >
                  <Mail className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>{siteConfig.email}</span>
                </a>
              </div>
            </div>
          </div>

          {/* Column 4: Informasi & Lokasi */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Informasi &amp; Lokasi
            </h4>
            <div className="space-y-2.5 text-[#CCCCCC]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#DFC793] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{siteConfig.addressName}</strong>
                  <p className="text-[11px] text-[#AAAAAA] mt-1 leading-relaxed">
                    {siteConfig.addressDetail}
                  </p>
                  {siteConfig.mapsShareUrl && (
                    <a
                      href={siteConfig.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-block mt-1.5 text-[11px] text-[#DFC793] font-semibold hover:underline"
                    >
                      Buka Google Maps &rarr;
                    </a>
                  )}
                </div>
              </div>

              <div className="text-[11px] text-[#AAAAAA] pt-1 leading-relaxed">
                {siteConfig.disclaimerText}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#999999]">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.cityLabel}. All rights reserved.
          </div>
          <div className="text-[#DFC793]/90">
            <span>Hotel Makkah · Hotel Madinah · Taxi &amp; Transportasi</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
