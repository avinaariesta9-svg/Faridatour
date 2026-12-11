import React, { useState, useEffect } from 'react';
import { SectionId } from './types';
import { Navbar } from './components/Navbar';
import { HeroSliderBanner } from './components/HeroSliderBanner';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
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
  const [selectedConsultTopic, setSelectedConsultTopic] = useState<string>(
    'Konsultasi Rencana Umroh'
  );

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

  const openBlogPage = () => {
    setViewMode('blog');
    window.history.pushState(null, '', '/#blog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openPanduanPage = () => {
    setViewMode('panduan');
    window.history.pushState(null, '', '/#panduan');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openFasilitasPage = () => {
    setViewMode('fasilitas');
    window.history.pushState(null, '', '/#fasilitas');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openArticleDetail = (articleId: string) => {
    setActiveArticleId(articleId);
    setViewMode('article');
    window.history.pushState(null, '', `/#artikel/${encodeURIComponent(articleId)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectPackageTopic = (topic: string) => {
    setSelectedConsultTopic(topic);
    if (viewMode !== 'home') {
      setViewMode('home');
      window.history.pushState(null, '', '/#kontak');
      setTimeout(() => {
        const formEl = document.getElementById('form-pendaftaran');
        if (formEl) {
          const offsetPosition = formEl.getBoundingClientRect().top + window.pageYOffset - 88;
          window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
        }
      }, 80);
      return;
    }

    const formEl = document.getElementById('form-pendaftaran');
    if (formEl) {
      const offsetPosition = formEl.getBoundingClientRect().top + window.pageYOffset - 88;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  // Dedicated Hidden Admin Route (/admin) — completely isolated from public visitor UI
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

      {/* Clean Public Navbar (Zero Admin Triggers) */}
      <Navbar
        activeSection={activeSection}
        onNavigate={scrollToSection}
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
          <HeroSection onNavigate={scrollToSection} />
          <HeroSliderBanner onNavigate={scrollToSection} />
          <InfoUmrohHajiSection
            onSelectTopic={handleSelectPackageTopic}
            onOpenPanduan={openPanduanPage}
            onOpenFasilitas={openFasilitasPage}
          />
          <AboutSection onNavigate={scrollToSection} />
          <TipsArtikelSection onOpenArticle={openArticleDetail} onOpenBlog={openBlogPage} />
          <LokasiKonsultasiSection onNavigate={scrollToSection} />
          <section id="kontak">
            <KontakSection preselectedTopic={selectedConsultTopic} />
            <TemukanLokasiSection quotaExceeded={quotaExceeded} />
          </section>
        </main>
      )}

      {/* Clean Public Footer (Zero Admin Triggers) */}
      <Footer
        onNavigate={scrollToSection}
        onOpenPanduan={openPanduanPage}
        onOpenBlog={openBlogPage}
      />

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
