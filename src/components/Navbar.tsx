import React, { useState, useEffect } from 'react';
import { Menu, X, MessageCircle, Lock } from 'lucide-react';
import { SectionId } from '../types';
import { useCms } from '../context/CmsContext';
import { BrandLogo } from './BrandLogo';
import { trackWhatsAppClick } from '../lib/analytics';

interface NavbarProps {
  activeSection: SectionId;
  onNavigate: (id: SectionId) => void;
  onOpenAdmin?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenAdmin,
}) => {
  const { siteConfig } = useCms();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const waDigits = (siteConfig.whatsappNumber || '6285861275083').replace(/\D/g, '') || '6285861275083';
  const waHref = `https://wa.me/${waDigits}?text=${encodeURIComponent(
    siteConfig.whatsappDefaultMessage
  )}`;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks: { id: SectionId; label: string }[] = [
    { id: 'beranda', label: 'Beranda' },
    { id: 'paket', label: 'Paket' },
    { id: 'fasilitas', label: 'Fasilitas' },
    { id: 'tentang', label: 'Tentang' },
    { id: 'kontak', label: 'Kontak' },
  ];

  const handleLinkClick = (id: SectionId) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/97 backdrop-blur-md shadow-xs border-b border-[#E5DEC9] py-3'
          : 'bg-gradient-to-b from-[#042F24]/92 via-[#042F24]/65 to-transparent py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4 sm:gap-8">
          {/* Logo Farida Tour Travel */}
          <button
            type="button"
            onClick={() => handleLinkClick('beranda')}
            className="flex items-center text-left focus:outline-none whitespace-nowrap shrink-0"
            aria-label={`${siteConfig.brandName} - Beranda`}
          >
            <BrandLogo
              theme={isScrolled ? 'light' : 'dark'}
              size="sm"
              showWordmark={true}
            />
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Navigasi Utama">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-sm tracking-wide transition-colors whitespace-nowrap shrink-0 py-1.5 relative ${
                    isActive
                      ? isScrolled
                        ? 'text-[#064E3B] font-semibold'
                        : 'text-[#DFC793] font-semibold'
                      : isScrolled
                      ? 'text-[#44564F] hover:text-[#064E3B]'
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

          {/* Right Actions: WhatsApp + Mobile Hamburger + Hidden Admin Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 bg-[#064E3B] hover:bg-[#043628] text-white border border-[#C8A96A]/85 text-xs font-semibold uppercase tracking-wider rounded-full transition-all shadow-2xs whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#DFC793]" />
              <span>WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`md:hidden p-2 rounded-lg focus:outline-none focus:ring-1 focus:ring-[#C8A96A] transition-colors ${
                isScrolled
                  ? 'text-[#064E3B] hover:bg-[#FAF9F5]'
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
                className={`p-1.5 rounded-full transition-opacity duration-300 opacity-15 hover:opacity-100 focus:opacity-100 focus:outline-none ${
                  isScrolled ? 'text-[#064E3B]/50 hover:text-[#064E3B]' : 'text-white/40 hover:text-[#DFC793]'
                }`}
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Hamburger Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-md border-b border-[#E5DEC9] px-4 pt-3 pb-5 space-y-1.5 shadow-lg">
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleLinkClick(link.id)}
                className={`w-full text-left px-4 py-3 rounded-xl text-sm transition-colors ${
                  isActive
                    ? 'bg-[#064E3B] text-white font-semibold border border-[#C8A96A]/65'
                    : 'text-[#14221D] hover:bg-[#FAF9F5]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
          <div className="pt-2 border-t border-[#E5DEC9]">
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick()}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-white bg-[#064E3B] border border-[#C8A96A] rounded-full hover:bg-[#043628] transition-all"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC793]" />
              <span>WhatsApp: {siteConfig.whatsappDisplay}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
