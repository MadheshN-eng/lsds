import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { SERVICES, SERVICE_CATEGORIES, type RoutePath } from './data/lumiereData';
import { AboutPage } from './pages/AboutPage';
import { ConsultationPage } from './pages/ConsultationPage';
import { HomePage } from './pages/HomePage';
import { IndustriesPage } from './pages/IndustriesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ServicesPage } from './pages/ServicesPage';

function normalizeRoute(raw: string): RoutePath {
  const cleaned = raw.replace(/^#/, '').replace(/\/+$/, '') || '/';
  if (cleaned === '/about') return '/about';
  if (cleaned === '/services') return '/services';
  if (cleaned.startsWith('/services/')) {
    const slug = cleaned.slice('/services/'.length);
    const valid =
      SERVICE_CATEGORIES.some((c) => c.slug === slug) ||
      SERVICES.some((s) => s.id === slug);
    return valid ? (`/services/${slug}` as RoutePath) : '/services';
  }
  if (cleaned === '/industries') return '/industries';
  if (cleaned === '/consultation' || cleaned === '/contact') return '/consultation';
  return '/';
}

function getInitialRoute(): RoutePath {
  if (typeof window === 'undefined') return '/';
  if (window.location.hash && window.location.hash.startsWith('#/')) {
    return normalizeRoute(window.location.hash);
  }
  if (window.location.pathname && window.location.pathname !== '/') {
    return normalizeRoute(window.location.pathname);
  }
  return '/';
}

function getPageTitle(path: RoutePath): string {
  const base = 'Lumiere Security & Detective Services (LSDS)';
  if (path === '/about') return `About Us | ${base}`;
  if (path === '/services') return `Services | ${base}`;
  if (path.startsWith('/services/')) {
    const slug = path.slice('/services/'.length);
    const cat = SERVICE_CATEGORIES.find((c) => c.slug === slug);
    const svc = SERVICES.find((s) => s.id === slug);
    const name = cat?.title ?? svc?.title ?? 'Services';
    return `${name} | ${base}`;
  }
  if (path === '/industries') return `Industries | ${base}`;
  if (path === '/consultation') return `Request a Consultation | ${base}`;
  return `${base} | Chennai, India`;
}

export default function App() {
  const [currentPath, setCurrentPath] = useState<RoutePath>(getInitialRoute);
  const [preselectedService, setPreselectedService] = useState<string>('');

  useEffect(() => {
    const syncFromUrl = () => {
      setCurrentPath(getInitialRoute());
    };
    window.addEventListener('hashchange', syncFromUrl);
    window.addEventListener('popstate', syncFromUrl);
    return () => {
      window.removeEventListener('hashchange', syncFromUrl);
      window.removeEventListener('popstate', syncFromUrl);
    };
  }, []);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  const navigate = useCallback((path: RoutePath) => {
    const targetHash = `#${path}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPath(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleEnquireService = useCallback(
    (serviceTitle: string) => {
      setPreselectedService(serviceTitle);
      navigate('/consultation');
    },
    [navigate]
  );

  const renderPage = () => {
    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }
    if (currentPath === '/services') {
      return <ServicesPage onNavigate={navigate} onEnquireService={handleEnquireService} />;
    }
    if (currentPath.startsWith('/services/')) {
      const slug = currentPath.slice('/services/'.length);
      return (
        <ServiceDetailPage
          slug={slug}
          onNavigate={navigate}
          onEnquireService={handleEnquireService}
        />
      );
    }
    if (currentPath === '/industries') {
      return (
        <IndustriesPage onNavigate={navigate} onEnquireService={handleEnquireService} />
      );
    }
    if (currentPath === '/consultation') {
      return (
        <ConsultationPage
          preselectedService={preselectedService}
          onNavigate={navigate}
        />
      );
    }
    return <HomePage onNavigate={navigate} />;
  };

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-300"
      style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}
    >
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer onNavigate={navigate} />
    </div>
  );
}
