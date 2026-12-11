import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock } from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  solidSurface?: boolean;
  isAdmin?: boolean;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  solidSurface = false,
  isAdmin = false,
  onOpenAdmin,
}) => {
  const { siteConfig } = useCms();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const waHref = `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(siteConfig.whatsappDefaultMessage)}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const useSolidHeader = isScrolled || solidSurface;

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'paket', label: 'Paket' },
    { id: 'galeri', label: 'Galeri' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleLinkClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        useSolidHeader
          ? 'bg-[#FAF8F3]/95 backdrop-blur-md shadow-xs border-b border-[#C8A96A]/30 py-3.5'
          : 'bg-gradient-to-b from-[#04281E]/85 via-[#04281E]/45 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
          {/* Zone 1: Baitullah Ka'bah Brand Logo & Wordmark */}
          <button
            onClick={() => handleLinkClick('beranda')}
            className="flex items-center text-left group transition-transform focus:outline-none whitespace-nowrap shrink-0"
            aria-label="Farida Tour & Travel - Kembali ke Beranda"
          >
            <BrandLogo theme={useSolidHeader ? 'light' : 'dark'} size="sm" />
          </button>

          {/* Zone 2: Modern Navigation Links */}
          <nav className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = !solidSurface && activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 py-1 relative ${
                    isActive
                      ? useSolidHeader
                        ? 'text-[#064E3B] font-semibold'
                        : 'text-[#DFC793] font-semibold'
                      : useSolidHeader
                      ? 'text-[#44564F] hover:text-[#063B2C]'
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

          {/* Zone 3: Top-Right WhatsApp CTA + ADMIN Key Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 px-4 lg:px-5 py-2.5 text-xs font-semibold uppercase tracking-widest text-white bg-gradient-to-r from-[#065F46] to-[#059669] border border-[#C8A96A]/45 rounded-full hover:brightness-110 transition-all shadow-xs whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
              <span>Konsultasi WA</span>
            </a>

            <button
              type="button"
              onClick={() => onOpenAdmin?.()}
              aria-label={isAdmin ? 'Buka Dashboard CMS Admin' : 'Login Admin CMS'}
              title={isAdmin ? 'Dashboard CMS Admin' : 'Login Admin'}
              className={`inline-flex items-center gap-1.5 px-2.5 sm:px-4 py-2 sm:py-2.5 text-[10px] sm:text-xs font-bold uppercase tracking-wider rounded-full border transition-all shadow-xs whitespace-nowrap shrink-0 ${
                useSolidHeader
                  ? 'bg-[#063B2C] text-white border-[#C8A96A] hover:bg-[#04281E]'
                  : 'bg-[#04281E]/85 text-[#DFC793] border-[#C8A96A]/70 hover:bg-[#063B2C] hover:text-white'
              }`}
            >
              <Lock className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#DFC793] shrink-0" />
              <span>ADMIN</span>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-1.5 sm:p-2 rounded-md focus:outline-none focus:ring-1 focus:ring-[#C8A96A] transition-colors ${
                useSolidHeader
                  ? 'text-[#063B2C] hover:text-[#059669]'
                  : 'text-white hover:text-[#DFC793]'
              }`}
              aria-label={mobileMenuOpen ? 'Tutup menu' : 'Buka menu'}
            >
              {mobileMenuOpen ? <X className="w-5 h-5 sm:w-6 sm:h-6" /> : <Menu className="w-5 h-5 sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer / Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#FAF8F3]/98 backdrop-blur-md border-b border-[#C8A96A]/30 px-4 pt-3 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#064E3B]/10 text-[#064E3B] font-semibold border border-[#C8A96A]/40'
                    : 'text-[#394A43] hover:bg-white hover:text-[#063B2C]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E6DEC8]">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-[#065F46] to-[#059669] border border-[#C8A96A]/40 rounded-full hover:brightness-110 transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>Chat WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
