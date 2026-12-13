import React from 'react';
import {
  MessageCircle,
  Mail,
  MapPin,
  Instagram,
  Facebook,
} from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';
import { trackWhatsAppClick } from '../lib/analytics';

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

  const ownerWaDigits =
    (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waUrlOwner = `https://wa.me/${ownerWaDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  return (
    <footer className="bg-[#042F24] text-[#E6ECE8] border-t-2 border-[#C8A96A]/65 pt-14 pb-10 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-10 border-b border-white/10">
          {/* Column 1: Logo & Deskripsi Singkat */}
          <div className="lg:col-span-4 space-y-4">
            <BrandLogo theme="dark" size="md" />

            <p className="text-[#D4DFDA] text-xs sm:text-sm leading-relaxed font-light">
              {siteConfig.tagline} Layanan konsultasi informasi Umroh, Haji, tiket pesawat, serta booking hotel dan armada taxi Makkah–Madinah.
            </p>

            <div className="flex items-center gap-2.5 pt-1">
              <a
                href={waUrlOwner}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackWhatsAppClick()}
                aria-label="WhatsApp Farida Tour & Travel"
                className="w-9 h-9 rounded-full bg-[#063B2C] border border-[#C8A96A]/50 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#042F24] flex items-center justify-center transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram Farida Tour & Travel"
                className="w-9 h-9 rounded-full bg-[#063B2C] border border-[#C8A96A]/50 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#042F24] flex items-center justify-center transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook Farida Tour & Travel"
                className="w-9 h-9 rounded-full bg-[#063B2C] border border-[#C8A96A]/50 text-[#DFC793] hover:bg-[#C8A96A] hover:text-[#042F24] flex items-center justify-center transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Link Navigasi Cepat */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Navigasi
            </h4>
            <ul className="space-y-2.5 text-[#D4DFDA]">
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
                  onClick={() => onNavigate('paket')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Paket Layanan
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('fasilitas')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Fasilitas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('galeri')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Galeri
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('tentang')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Tentang Kami
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('kontak')}
                  className="hover:text-[#DFC793] transition-colors text-left"
                >
                  Kontak
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Kontak Ringkas */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Kontak Cepat
            </h4>
            <div className="space-y-3 text-[#D4DFDA]">
              <div>
                <span className="text-[11px] text-[#A8BCB3] block">
                  Konsultasi Utama ({siteConfig.ownerName})
                </span>
                <a
                  href={waUrlOwner}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick()}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#DFC793] font-semibold mt-0.5 tabular-nums"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>{siteConfig.whatsappDisplay}</span>
                </a>
              </div>

              <div>
                <span className="text-[11px] text-[#A8BCB3] block">
                  Booking Hotel &amp; Taxi ({partnerName})
                </span>
                <a
                  href={waUrlPartner}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackWhatsAppClick('taxi_transportasi')}
                  className="inline-flex items-center gap-1.5 text-white hover:text-[#DFC793] font-semibold mt-0.5 tabular-nums"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
                  <span>{partnerWaDisplay}</span>
                </a>
              </div>

              <div>
                <span className="text-[11px] text-[#A8BCB3] block">Email</span>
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

          {/* Column 4: Alamat & Keterangan */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[#DFC793] font-semibold text-xs uppercase tracking-[0.16em]">
              Alamat Kantor
            </h4>
            <div className="space-y-2.5 text-[#D4DFDA]">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#DFC793] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-white block">{siteConfig.addressName}</strong>
                  <p className="text-[11px] text-[#C6D5CE] mt-1 leading-relaxed">
                    {siteConfig.addressDetail}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#A8BCB3]">
          <div>
            &copy; {new Date().getFullYear()} {siteConfig.brandName} · {siteConfig.cityLabel}. Hak cipta dilindungi.
          </div>
          <div className="text-[#DFC793]/90">
            <span>Umroh · Haji · Tiket Pesawat &amp; Hotel</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
