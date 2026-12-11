import React from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  ShieldAlert,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
  onOpenPanduan?: () => void;
  onOpenBlog?: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigate,
  onOpenPanduan,
  onOpenBlog,
}) => {
  const { siteConfig } = useCms();
  const waUrlOwner = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-[#0D0D0D] text-[#E5E5E5] border-t-2 border-[#C8A96A]/55 pt-16 pb-12 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Mandatory Disclaimer Notice */}
        <div className="mb-12 p-5 sm:p-6 rounded-2xl bg-[#161616] border border-[#C8A96A]/35">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="w-5 h-5 text-[#DFC793] shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFC793] block mb-1">
                Pernyataan Resmi &amp; Penafian (Disclaimer):
              </span>
              <p className="text-xs sm:text-sm text-white/85 leading-relaxed font-light">
                {siteConfig.disclaimerText}
              </p>
            </div>
          </div>
        </div>

        {/* 6. FOOTER 4-COLUMN COMPANY PROFILE STRUCTURE */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Column 1: Profil Farida Tour & Travel + Social Media */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo theme="dark" size="md" />

            <p className="text-[#CCCCCC] text-xs sm:text-sm leading-relaxed font-light">
              {siteConfig.tagline} Pendampingan informasi Umroh &amp; Haji bersama{' '}
              <strong className="text-white">{siteConfig.ownerName}</strong> di {siteConfig.cityLabel}.
            </p>

            {/* Social Media Icons */}
            <div className="pt-1">
              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#DFC793] block mb-2.5">
                Media Sosial &amp; Terhubung
              </span>
              <div className="flex items-center gap-2.5">
                <a
                  href={waUrlOwner}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Farida Tour & Travel"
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

          {/* Column 2: Layanan */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Layanan
            </h4>
            <ul className="space-y-2.5 text-[#CCCCCC]">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Paket Umroh &amp; Haji
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Hotel Makkah &amp; Madinah
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('layanan')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Taxi &amp; Transportasi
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
              {onOpenPanduan && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenPanduan}
                    className="hover:text-[#DFC793] transition-colors text-left"
                  >
                    Panduan Jamaah
                  </button>
                </li>
              )}
              {onOpenBlog && (
                <li>
                  <button
                    type="button"
                    onClick={onOpenBlog}
                    className="hover:text-[#DFC793] transition-colors text-left"
                  >
                    Artikel &amp; Tips
                  </button>
                </li>
              )}
            </ul>
          </div>

          {/* Column 3: Kontak WhatsApp */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Kontak WhatsApp
            </h4>
            <div className="space-y-3 text-[#CCCCCC]">
              <div>
                <span className="text-[11px] text-[#999999] block">
                  Konsultasi Umroh &amp; Haji ({siteConfig.ownerName})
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

          {/* Column 4: Lokasi & Informasi Perusahaan */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Lokasi &amp; Informasi
            </h4>
            <div className="space-y-2.5 text-[#CCCCCC]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#DFC793] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{siteConfig.addressName}</strong>
                  <p className="text-[11px] text-[#AAAAAA] mt-1 leading-relaxed">
                    {siteConfig.addressDetail}
                  </p>
                  <a
                    href={siteConfig.mapsShareUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block mt-1.5 text-[11px] text-[#DFC793] font-semibold hover:underline"
                  >
                    Buka Google Maps &rarr;
                  </a>
                </div>
              </div>

              <div className="text-[11px] text-[#AAAAAA] pt-1">
                Wilayah layanan: <span className="text-white">{siteConfig.serviceAreaText}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#999999]">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.ownerName} ·{' '}
            {siteConfig.cityLabel}. All rights reserved.
          </div>
          <div className="text-[#DFC793]/90">
            <span>Media Informasi &amp; Layanan Perjalanan Ibadah</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
