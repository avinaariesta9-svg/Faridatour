import React, { useState, useEffect, useCallback } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { LayananHighlightSection } from './components/sections/LayananHighlightSection';
import { LayananUnggulanSection } from './components/sections/LayananUnggulanSection';
import { BookingHotelTaxiCard } from './components/BookingHotelTaxiCard';
import { BannerBookingSection } from './components/sections/BannerBookingSection';
import { KontakSection } from './components/sections/KontakSection';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider } from './context/CmsContext';

type ViewMode = 'home' | 'admin';

function parseRouteFromLocation(): {
  view: ViewMode;
  section: SectionId;
} {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = (window.location.hash || '').toLowerCase();

  if (pathname === '/admin' || pathname.startsWith('/admin/') || hash === '#admin') {
    return { view: 'admin', section: 'beranda' };
  }
  if (hash === '#profil' || hash === '#profil-singkat') {
    return { view: 'home', section: 'profil' };
  }
  if (hash === '#layanan' || hash === '#layanan-unggulan') {
    return { view: 'home', section: 'layanan' };
  }
  if (hash === '#galeri-hotel') {
    return { view: 'home', section: 'galeri-hotel' };
  }
  if (hash === '#galeri-taxi') {
    return { view: 'home', section: 'galeri-taxi' };
  }
  if (hash === '#galeri') {
    return { view: 'home', section: 'galeri' };
  }
  if (hash === '#booking-kontak' || hash === '#banner') {
    return { view: 'home', section: 'booking-kontak' };
  }
  if (hash === '#kontak' || hash === '#form-pendaftaran') {
    return { view: 'home', section: 'kontak' };
  }
  return { view: 'home', section: 'beranda' };
}

function scrollSmoothToSection(id: SectionId) {
  if (id === 'beranda') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(id);
  if (el) {
    const y = el.getBoundingClientRect().top + window.pageYOffset - 78;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

function AppContent() {
  const initialRoute = parseRouteFromLocation();
  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<SectionId>(initialRoute.section);

  useEffect(() => {
    if (initialRoute.view === 'home' && initialRoute.section !== 'beranda') {
      const timer = setTimeout(() => scrollSmoothToSection(initialRoute.section), 120);
      return () => clearTimeout(timer);
    }
  }, [initialRoute.section, initialRoute.view]);

  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseRouteFromLocation();
      setViewMode(next.view);
      setActiveSection(next.section);
      if (next.view === 'home') {
        setTimeout(() => scrollSmoothToSection(next.section), 60);
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleRouteChange);
    window.addEventListener('popstate', handleRouteChange);
    return () => {
      window.removeEventListener('hashchange', handleRouteChange);
      window.removeEventListener('popstate', handleRouteChange);
    };
  }, []);

  // Scroll spy across the single vertical page
  useEffect(() => {
    if (viewMode !== 'home') return;

    const sectionIds: SectionId[] = [
      'beranda',
      'profil',
      'layanan',
      'galeri-hotel',
      'galeri-taxi',
      'booking-kontak',
      'kontak',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current: SectionId = 'beranda';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY;
          if (top <= scrollPos) {
            current = id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode]);

  const scrollToSection = useCallback(
    (id: SectionId) => {
      setActiveSection(id);
      const targetHash = id === 'beranda' ? '/' : `/#${id}`;

      if (viewMode !== 'home') {
        setViewMode('home');
        window.history.pushState(null, '', targetHash);
        setTimeout(() => scrollSmoothToSection(id), 80);
        return;
      }

      window.history.replaceState(null, '', targetHash);
      scrollSmoothToSection(id);
    },
    [viewMode]
  );

  const openAdminPage = () => {
    setViewMode('admin');
    window.history.pushState(null, '', '/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Protected Admin Route (/admin or #admin)
  if (viewMode === 'admin') {
    return <AdminDashboardPage onBackHome={() => scrollToSection('beranda')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {/* 1. Header dan Logo Farida Tour Travel */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenAdmin={openAdminPage}
        solidSurface={false}
      />

      <main className="flex-grow">
        {/* 2. Hero Section / Banner Utama */}
        <HeroSection onNavigate={scrollToSection} />

        {/* 3. Profil dan Layanan Travel */}
        <AboutSection onNavigate={scrollToSection} />
        <LayananHighlightSection onSelectTarget={(targetId) => scrollToSection(targetId)} />
        <LayananUnggulanSection />

        {/* 4 & 5. Galeri Hotel Makkah & Madinah, Galeri Armada Taxi, dan Mitra Booking H ASHRAF B */}
        <section
          id="galeri"
          className="scroll-mt-20 py-16 sm:py-24 bg-[#F7F7F5] border-b border-[#E5E5E5]"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#9E7F43] block mb-2">
                Galeri Dokumentasi
              </span>
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-bold text-[#0D0D0D] leading-tight text-balance">
                Galeri Hotel &amp; Armada Taxi
              </h2>
              <div className="w-16 h-px bg-[#C8A96A] mx-auto mt-5" />
            </div>

            <BookingHotelTaxiCard />
          </div>
        </section>

        {/* 6. Informasi Booking dan Kontak WhatsApp */}
        <BannerBookingSection />
        <KontakSection />
      </main>

      {/* 7. Footer */}
      <Footer onNavigate={scrollToSection} />

      <FloatingWhatsApp />
      <ScrollToTop />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <CmsProvider>
        <AppContent />
      </CmsProvider>
    </ErrorBoundary>
  );
}
