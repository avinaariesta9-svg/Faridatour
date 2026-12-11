import React, { useState, useEffect } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { LayananHighlightSection } from './components/sections/LayananHighlightSection';
import { BannerBookingSection } from './components/sections/BannerBookingSection';
import { BookingHotelTaxiCard } from './components/BookingHotelTaxiCard';
import { LayananUnggulanSection } from './components/sections/LayananUnggulanSection';
import { BlogPage } from './components/sections/BlogPage';
import { ArticleDetailPage } from './components/sections/ArticleDetailPage';
import { PanduanEdukasiPage } from './components/sections/PanduanEdukasiPage';
import { HotelTransportasiPage } from './components/sections/HotelTransportasiPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider, useCms } from './context/CmsContext';

type ViewMode = 'home' | 'blog' | 'article' | 'panduan' | 'fasilitas' | 'admin';

function parseRouteFromLocation(): {
  view: ViewMode;
  articleId?: string;
  section?: SectionId;
} {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
  const hash = window.location.hash || '';

  if (pathname === '/admin' || pathname.startsWith('/admin/') || hash === '#admin') {
    return { view: 'admin' };
  }
  if (hash === '#blog') {
    return { view: 'blog' };
  }
  if (hash === '#panduan') {
    return { view: 'panduan' };
  }
  if (hash === '#fasilitas') {
    return { view: 'fasilitas' };
  }
  if (hash.startsWith('#artikel/')) {
    const id = decodeURIComponent(hash.replace('#artikel/', ''));
    return { view: 'article', articleId: id };
  }
  if (hash === '#layanan') {
    return { view: 'home', section: 'layanan' };
  }
  if (hash === '#galeri') {
    return { view: 'home', section: 'galeri' };
  }
  if (hash === '#kontak' || hash === '#form-pendaftaran') {
    return { view: 'home', section: 'kontak' };
  }
  return { view: 'home', section: 'beranda' };
}

function AppContent() {
  const { articles } = useCms();
  const initialRoute = parseRouteFromLocation();
  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.view);
  const [activeSection, setActiveSection] = useState<SectionId>(initialRoute.section || 'beranda');
  const [activeArticleId, setActiveArticleId] = useState<string>(
    initialRoute.articleId || articles[0]?.id || 'tips-raudhah'
  );
  const [quotaExceeded, setQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const handleRouteChange = () => {
      const next = parseRouteFromLocation();
      setViewMode(next.view);
      if (next.articleId) {
        setActiveArticleId(next.articleId);
      }
      if (next.section) {
        setActiveSection(next.section);
        setTimeout(() => {
          if (next.section === 'beranda') {
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
          }
          const el = document.getElementById(next.section!);
          if (el) {
            const offset = el.getBoundingClientRect().top + window.pageYOffset - 76;
            window.scrollTo({ top: offset, behavior: 'smooth' });
          }
        }, 60);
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

  // Scroll spy for single-page home sections
  useEffect(() => {
    if (viewMode !== 'home') return;

    const sectionIds: SectionId[] = ['beranda', 'layanan', 'galeri', 'kontak'];
    const handleScroll = () => {
      const scrollPos = window.scrollY + 140;
      let current: SectionId = 'beranda';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [viewMode]);

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);
    const targetUrl = id === 'beranda' ? '/' : `/#${id}`;
    if (viewMode !== 'home') {
      setViewMode('home');
      window.history.pushState(null, '', targetUrl);
      setTimeout(() => {
        if (id === 'beranda') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
          return;
        }
        const el = document.getElementById(id);
        if (el) {
          const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }, 80);
      return;
    }

    window.history.pushState(null, '', targetUrl);
    if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.pageYOffset - 76;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const openAdminPage = () => {
    setViewMode('admin');
    window.history.pushState(null, '', '/admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openBlogPage = () => {
    setViewMode('blog');
    window.history.pushState(null, '', '/#blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticleDetail = (articleId: string) => {
    setActiveArticleId(articleId);
    setViewMode('article');
    window.history.pushState(null, '', `/#artikel/${encodeURIComponent(articleId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Protected Admin Route (/admin or #admin)
  if (viewMode === 'admin') {
    return <AdminDashboardPage onBackHome={() => scrollToSection('beranda')} />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#111111]">
      {quotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        onOpenAdmin={openAdminPage}
        solidSurface={viewMode !== 'home'}
      />

      {viewMode === 'blog' ? (
        <main className="flex-grow">
          <BlogPage
            onOpenArticle={openArticleDetail}
            onBackHome={() => scrollToSection('beranda')}
          />
        </main>
      ) : viewMode === 'article' ? (
        <main className="flex-grow">
          <ArticleDetailPage
            articleId={activeArticleId}
            onOpenArticle={openArticleDetail}
            onOpenBlog={openBlogPage}
            onBackHome={() => scrollToSection('beranda')}
          />
        </main>
      ) : viewMode === 'panduan' ? (
        <main className="flex-grow">
          <PanduanEdukasiPage
            onBackHome={() => scrollToSection('beranda')}
            onOpenBlog={openBlogPage}
          />
        </main>
      ) : viewMode === 'fasilitas' ? (
        <main className="flex-grow">
          <HotelTransportasiPage onBackHome={() => scrollToSection('beranda')} />
        </main>
      ) : (
        <main className="flex-grow">
          {/* 1. Hero */}
          <HeroSection onNavigate={scrollToSection} />

          {/* 2. Layanan (Hotel Makkah, Hotel Madinah, Taxi Makkah, Taxi Madinah) */}
          <LayananHighlightSection onSelectCategory={() => scrollToSection('galeri')} />

          {/* 3. Banner (Booking Hotel & Taxi 24 Jam) */}
          <BannerBookingSection />

          {/* 4. Galeri (Slider HOTEL dan TAXI 3 Foto Sekaligus + Tombol Panah Kanan/Kiri + Profil H ASHRAF B) */}
          <section
            id="galeri"
            className="py-16 sm:py-24 bg-[#F7F7F5] border-b border-[#E5E5E5]"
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

          {/* 5. Layanan Unggulan */}
          <LayananUnggulanSection />
        </main>
      )}

      {/* 6. Footer (Kontak, Informasi & Media Sosial) */}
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
