import React, { useState, useEffect, useCallback } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { KeunggulanSection } from './components/sections/KeunggulanSection';
import { PilihanLayananSection } from './components/sections/PilihanLayananSection';
import { FasilitasSection } from './components/sections/FasilitasSection';
import { GaleriSection } from './components/sections/GaleriSection';
import { AboutSection } from './components/sections/AboutSection';
import { KontakSection } from './components/sections/KontakSection';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider } from './context/CmsContext';
import { trackDailyVisit } from './lib/analytics';

type ViewMode = 'home' | 'admin';

function parseRouteFromLocation(): {
  view: ViewMode;
  section: SectionId;
} {
  const pathname = (window.location.pathname.replace(/\/+$/, '') || '/').toLowerCase();
  const hash = (window.location.hash || '').toLowerCase();

  if (
    pathname === '/admin' ||
    pathname.startsWith('/admin/') ||
    hash === '#admin' ||
    hash.startsWith('#/admin')
  ) {
    return { view: 'admin', section: 'beranda' };
  }
  if (hash === '#keunggulan') {
    return { view: 'home', section: 'keunggulan' };
  }
  if (hash === '#paket') {
    return { view: 'home', section: 'paket' };
  }
  if (hash === '#fasilitas') {
    return { view: 'home', section: 'fasilitas' };
  }
  if (hash === '#galeri') {
    return { view: 'home', section: 'galeri' };
  }
  if (hash === '#tentang') {
    return { view: 'home', section: 'tentang' };
  }
  if (hash === '#kontak') {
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
    const y = el.getBoundingClientRect().top + window.pageYOffset - 74;
    window.scrollTo({ top: y, behavior: 'smooth' });
  }
}

function AppContent() {
  const initialRoute = parseRouteFromLocation();
  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<SectionId>(initialRoute.section);

  useEffect(() => {
    if (viewMode === 'home') {
      void trackDailyVisit();
    }
    document.title =
      viewMode === 'admin'
        ? 'Portal Admin | FARIDA TOUR & TRAVEL'
        : 'FARIDA TOUR & TRAVEL | Salatiga · Informasi Umroh & Haji';
  }, [viewMode]);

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

  // Scroll spy across One Page sections
  useEffect(() => {
    if (viewMode !== 'home') return;

    const sectionIds: SectionId[] = [
      'beranda',
      'keunggulan',
      'paket',
      'fasilitas',
      'galeri',
      'tentang',
      'kontak',
    ];

    const handleScroll = () => {
      const scrollPos = window.scrollY + 130;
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

  // Protected Admin Route (/admin, /admin/*, #admin)
  if (viewMode === 'admin') {
    return <AdminDashboardPage onBackHome={() => scrollToSection('beranda')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#14221D]">
      {/* 1. HEADER */}
      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      <main className="flex-grow">
        {/* 2. HERO */}
        <HeroSection onNavigate={scrollToSection} />

        {/* 3. KEUNGGULAN */}
        <KeunggulanSection />

        {/* 4. PILIHAN LAYANAN (3 Kartu: Paket Umroh, Paket Haji, Tiket Pesawat dan Hotel) */}
        <PilihanLayananSection />

        {/* 5. FASILITAS */}
        <FasilitasSection />

        {/* 6. GALERI (Masjidil Haram, Masjid Nabawi, Hotel, Pesawat, Dokumentasi Jamaah + H ASHRAF B) */}
        <GaleriSection />

        {/* 7. TENTANG KAMI */}
        <AboutSection onNavigate={scrollToSection} />

        {/* 8. KONTAK */}
        <KontakSection />
      </main>

      {/* 9. FOOTER */}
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
