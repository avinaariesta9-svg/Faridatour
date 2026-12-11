import React from 'react';
import { MessageCircle, Mail, MapPin, ShieldAlert, Lock } from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';

interface FooterProps {
  onNavigate: (id: SectionId) => void;
  onOpenBlog?: () => void;
  onOpenAdmin?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenBlog, onOpenAdmin }) => {
  const { siteConfig, isAdmin } = useCms();
  const waUrlExact = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-gradient-to-b from-[#063B2C] to-[#04281E] text-[#E6ECE9] border-t-2 border-[#C8A96A]/50 pt-20 pb-14 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Mandatory Disclaimer Box */}
        <div className="mb-14 p-6 rounded-2xl bg-[#04281E]/70 border border-[#C8A96A]/45 shadow-sm">
          <div className="flex items-start gap-3.5">
            <ShieldAlert className="w-5 h-5 text-[#DFC793] shrink-0 mt-0.5" />
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-[#DFC793] block mb-1.5">
                Pernyataan Resmi &amp; Penafian (Disclaimer):
              </span>
              <p className="text-xs sm:text-sm text-[#FAF8F3]/90 leading-relaxed">
                {siteConfig.disclaimerText}
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-[#C8A96A]/25">
          
          {/* Brand & Identity Column */}
          <div className="lg:col-span-5 space-y-4">
            <BrandLogo theme="dark" size="md" />

            <p className="text-[#D4DFDA] text-xs sm:text-sm leading-relaxed max-w-sm font-light">
              <strong className="text-white">Teman Info Umroh &amp; Haji</strong> bersama <strong className="text-[#DFC793]">{siteConfig.ownerName}</strong> di {siteConfig.cityLabel}.
              Mendampingi setiap niat suci menuju Baitullah dengan informasi yang jujur, hangat, dan amanah.
            </p>

            <div className="text-[11px] text-[#C2D1CA] space-y-1">
              <div>Lokasi Konsultasi: <strong className="text-white">{siteConfig.addressName}</strong></div>
              <div>Melayani wilayah: {siteConfig.serviceAreaText}</div>
            </div>
          </div>

          {/* Quick Nav Links */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.15em]">
              Navigasi Halaman
            </h4>
            <ul className="space-y-2.5 text-[#D4DFDA]">
              <li>
                <button
                  onClick={() => onNavigate('beranda')}
                  className="hover:text-[#DFC793] transition-colors"
                >
                  Beranda
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('paket')}
                  className="hover:text-[#DFC793] transition-colors"
                >
                  Paket
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('galeri')}
                  className="hover:text-[#DFC793] transition-colors"
                >
                  Galeri
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenBlog?.()}
                  className="hover:text-[#DFC793] transition-colors font-semibold text-[#DFC793]"
                >
                  Blog
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('kontak')}
                  className="hover:text-[#DFC793] transition-colors"
                >
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="lg:col-span-4 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.15em]">
              Kontak Konsultasi {siteConfig.ownerName}
            </h4>
            <div className="space-y-2.5 text-[#D4DFDA]">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#DFC793] shrink-0" />
                <span>WhatsApp: </span>
                <a
                  href={waUrlExact}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-white hover:text-[#DFC793] font-medium"
                >
                  {siteConfig.whatsappDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#DFC793] shrink-0" />
                <span>Email: </span>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="text-white hover:text-[#DFC793]"
                >
                  {siteConfig.email}
                </a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#DFC793] shrink-0 mt-0.5" />
                <div>
                  <span className="text-white">{siteConfig.addressName}</span>
                  <div className="mt-1">
                    <a
                      href={siteConfig.mapsShareUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-[#DFC793] font-semibold hover:underline"
                    >
                      Buka Google Maps →
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-3">
              <a
                href={waUrlExact}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#059669] to-[#10B981] hover:brightness-110 text-white border border-[#C8A96A]/50 font-bold text-xs uppercase tracking-wider rounded-full transition-all shadow-sm"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar with Admin CMS Icon Trigger */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#B7C8C0]">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.ownerName} · {siteConfig.cityLabel}. All rights reserved.
          </div>
          <div className="flex items-center gap-3 text-[#DFC793]/90">
            <span>Media Informasi Pribadi Umroh &amp; Haji</span>
            <button
              type="button"
              onClick={() => onOpenAdmin?.()}
              aria-label={isAdmin ? 'Buka Dashboard CMS Admin' : 'Login Admin CMS'}
              title={isAdmin ? 'Dashboard CMS Admin' : 'Login Admin'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/5 hover:bg-white/15 border border-[#C8A96A]/35 text-[#DFC793]/90 hover:text-white transition-colors"
            >
              <Lock className="w-3 h-3" />
              {isAdmin && <span className="text-[10px] font-semibold">Dashboard Admin</span>}
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
