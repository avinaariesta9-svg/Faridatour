import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock } from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenAdmin?: () => void;
  solidSurface?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenAdmin,
  solidSurface = false,
}) => {
  const { siteConfig } = useCms();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const partnerWaDigits =
    (siteConfig.hotelTaxiWhatsappNumber || '966567744379').replace(/\D/g, '') || '966567744379';
  const waHref = `https://wa.me/${partnerWaDigits}?text=${encodeURIComponent(
    `Assalamu'alaikum ${siteConfig.hotelTaxiContactName || 'H ASHRAF B'}, saya ingin booking layanan Hotel / Taxi melalui ${siteConfig.brandName}.`
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const useSolidHeader = isScrolled || solidSurface;

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'profil', label: 'Profil' },
    { id: 'layanan', label: 'Layanan' },
    { id: 'galeri-hotel', label: 'Hotel' },
    { id: 'galeri-taxi', label: 'Taxi' },
    { id: 'booking-kontak', label: 'Booking' },
  ];

  const handleLinkClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-white/95 backdrop-blur-md shadow-xs border-b border-[#E5E5E5] py-3.5'
          : 'bg-gradient-to-b from-black/80 via-black/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleLinkClick('beranda')}
            className="flex items-center text-left group transition-transform focus:outline-none whitespace-nowrap shrink-0"
            aria-label={`${siteConfig.brandName} - Beranda`}
          >
            <BrandLogo
              theme={useSolidHeader ? 'light' : 'dark'}
              size="sm"
              showWordmark={true}
            />
          </button>

          {/* Clean Navigation Links */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Navigasi Utama">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 py-1.5 relative ${
                    isActive
                      ? useSolidHeader
                        ? 'text-[#0D0D0D] font-semibold'
                        : 'text-[#DFC793] font-semibold'
                      : useSolidHeader
                      ? 'text-[#555555] hover:text-[#0D0D0D]'
                      : 'text-white/90 hover:text-white'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#C8A96A] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Actions: WhatsApp, Mobile Menu & Discreet Hidden Admin Lock */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold uppercase tracking-widest rounded-full transition-all whitespace-nowrap shrink-0 ${
                useSolidHeader
                  ? 'bg-[#0D0D0D] text-white border border-[#C8A96A]/80 hover:bg-[#222222]'
                  : 'bg-black/65 text-white border border-[#C8A96A]/75 hover:bg-black/90'
              }`}
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#C8A96A] transition-colors ${
                useSolidHeader
                  ? 'text-[#0D0D0D] hover:text-[#9E7F43]'
                  : 'text-white hover:text-[#DFC793]'
              }`}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

            {onOpenAdmin && (
              <button
                type="button"
                onClick={onOpenAdmin}
                aria-label="Akses Pengelola"
                className={`p-2 rounded-full transition-opacity duration-300 opacity-25 hover:opacity-100 focus:opacity-100 focus:outline-none ${
                  useSolidHeader
                    ? 'text-[#0D0D0D]/60 hover:text-[#0D0D0D]'
                    : 'text-white/60 hover:text-[#DFC793]'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-b border-[#E5E5E5] px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#0D0D0D] text-[#DFC793] font-semibold border border-[#C8A96A]/60'
                    : 'text-[#111111] hover:bg-[#F7F7F5]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E5E5E5]">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#0D0D0D] border border-[#C8A96A] rounded-full hover:bg-[#222222] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>Booking WA: {siteConfig.hotelTaxiWhatsappDisplay || '+966 56 774 4379'}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
