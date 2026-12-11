import React, { useState, useEffect } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSliderBanner } from './components/HeroSliderBanner';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { PartnerProfileSection } from './components/sections/PartnerProfileSection';
import { InfoUmrohHajiSection } from './components/sections/InfoUmrohHajiSection';
import { TipsArtikelSection } from './components/sections/TipsArtikelSection';
import { LokasiKonsultasiSection } from './components/sections/LokasiKonsultasiSection';
import { KontakSection } from './components/sections/KontakSection';
import { TemukanLokasiSection } from './components/sections/TemukanLokasiSection';
import { BlogPage } from './components/sections/BlogPage';
import { ArticleDetailPage } from './components/sections/ArticleDetailPage';
import { PanduanEdukasiPage } from './components/sections/PanduanEdukasiPage';
import { HotelTransportasiPage } from './components/sections/HotelTransportasiPage';
import { AdminDashboardPage } from './components/admin/AdminDashboardPage';
import { AdminLoginModal } from './components/admin/AdminLoginModal';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { ScrollToTop } from './components/ScrollToTop';
import { ErrorBoundary } from './components/ErrorBoundary';
import { CmsProvider, useCms } from './context/CmsContext';

type ViewMode = 'home' | 'blog' | 'article' | 'panduan' | 'fasilitas' | 'admin';

function parseRouteFromHash(): { view: ViewMode; articleId?: string } {
  const hash = window.location.hash || '';
  if (hash === '#blog') {
    return { view: 'blog' };
  }
  if (hash === '#panduan') {
    return { view: 'panduan' };
  }
  if (hash === '#fasilitas') {
    return { view: 'fasilitas' };
  }
  if (hash === '#admin') {
    return { view: 'admin' };
  }
  if (hash.startsWith('#artikel/')) {
    const id = decodeURIComponent(hash.replace('#artikel/', ''));
    return { view: 'article', articleId: id };
  }
  return { view: 'home' };
}

function AppContent() {
  const { articles, isAdmin } = useCms();
  const initialRoute = parseRouteFromHash();
  const [viewMode, setViewMode] = useState<ViewMode>(initialRoute.view);
  const [activeArticleId, setActiveArticleId] = useState<string>(
    initialRoute.articleId || articles[0]?.id || 'tips-raudhah'
  );
  const [activeSection, setActiveSection] = useState<SectionId>('beranda');
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [selectedConsultTopic, setSelectedConsultTopic] = useState<string>('Konsultasi Rencana Umroh');
  const [showAdminLogin, setShowAdminLogin] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const next = parseRouteFromHash();
      setViewMode(next.view);
      if (next.articleId) {
        setActiveArticleId(next.articleId);
      }
      if (next.view !== 'home') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openBlogPage = () => {
    setViewMode('blog');
    window.history.pushState(null, '', '#blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPanduanPage = () => {
    setViewMode('panduan');
    window.history.pushState(null, '', '#panduan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFasilitasPage = () => {
    setViewMode('fasilitas');
    window.history.pushState(null, '', '#fasilitas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAdminDashboard = () => {
    setShowAdminLogin(false);
    setViewMode('admin');
    window.history.pushState(null, '', '#admin');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticleDetail = (articleId: string) => {
    setActiveArticleId(articleId);
    setViewMode('article');
    window.history.pushState(null, '', `#artikel/${encodeURIComponent(articleId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (id: SectionId) => {
    setActiveSection(id);

    if (viewMode !== 'home') {
      setViewMode('home');
      window.history.pushState(null, '', '#beranda');
      setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          const offsetPosition = target.getBoundingClientRect().top + window.pageYOffset - 80;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return;
    }

    const element = document.getElementById(id);
    if (element) {
      const navOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  const handleSelectPackageTopic = (topic: string) => {
    setSelectedConsultTopic(topic);
    const formEl = document.getElementById('form-pendaftaran') || document.getElementById('kontak');
    if (formEl) {
      setActiveSection('kontak');
      const navOffset = 88;
      const offsetPosition = formEl.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (viewMode !== 'home') return;

    const sectionIds: SectionId[] = ['beranda', 'paket', 'galeri', 'kontak'];

    const handleScrollObserver = () => {
      const scrollY = window.scrollY;

      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const id = sectionIds[i];
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset - 130;
          if (scrollY >= top) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScrollObserver, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollObserver);
  }, [viewMode]);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F3] text-[#14221D]">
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

      {/* Sticky Modern Luxury Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
        solidSurface={viewMode !== 'home'}
        isAdmin={isAdmin}
        onOpenAdmin={() => (isAdmin ? openAdminDashboard() : setShowAdminLogin(true))}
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
      ) : viewMode === 'admin' ? (
        <main className="flex-grow">
          <AdminDashboardPage
            onBackHome={() => scrollToSection('beranda')}
            onOpenLoginModal={() => setShowAdminLogin(true)}
          />
        </main>
      ) : (
        /* One Page Content: Exact 3 Vertical Sections */
        <main className="flex-grow">
          {/* 1. BERANDA: Hero slider tepat di bawah navbar, foto utama, keunggulan, profil singkat & profil mitra agen */}
          <section id="beranda">
            <HeroSliderBanner />
            <HeroSection onNavigate={scrollToSection} />
            <AboutSection onNavigate={scrollToSection} />
            <PartnerProfileSection />
          </section>

          {/* 2. PAKET: Paket perjalanan Umroh & Haji, layanan, tautan panduan & fasilitas, galeri & max 3 artikel pilihan */}
          <section id="paket">
            <InfoUmrohHajiSection
              onSelectTopic={handleSelectPackageTopic}
              onOpenPanduan={openPanduanPage}
              onOpenFasilitas={openFasilitasPage}
            />
            <TipsArtikelSection
              onOpenArticle={openArticleDetail}
              onOpenBlog={openBlogPage}
            />
          </section>

          {/* 3. KONTAK: Lokasi, pendaftaran konsultasi, dan peta interaktif */}
          <section id="kontak">
            <LokasiKonsultasiSection onNavigate={scrollToSection} />
            <KontakSection preselectedTopic={selectedConsultTopic} />
            <TemukanLokasiSection quotaExceeded={quotaExceeded} />
          </section>
        </main>
      )}

      {/* Footer with Blog & Admin CMS Navigation */}
      <Footer
        onNavigate={scrollToSection}
        onOpenBlog={openBlogPage}
        onOpenAdmin={() => (isAdmin ? openAdminDashboard() : setShowAdminLogin(true))}
      />

      {/* Admin Login Modal */}
      <AdminLoginModal
        isOpen={showAdminLogin}
        onClose={() => setShowAdminLogin(false)}
        onSuccess={openAdminDashboard}
      />

      {/* Floating WhatsApp Action for Quick Chat */}
      <FloatingWhatsApp />

      {/* Back to Top Floating Button */}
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
