import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PageType } from '@/lib/constants';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HomePage from '@/pages/HomePage';
import ProductPage from '@/pages/ProductPage';
import HowItWorksPage from '@/pages/HowItWorksPage';
import BanksPage from '@/pages/BanksPage';
import EnterprisePage from '@/pages/EnterprisePage';
import SecurityPage from '@/pages/SecurityPage';
import CompanyPage from '@/pages/CompanyPage';
import ResourcesPage from '@/pages/ResourcesPage';
import ContactPage from '@/pages/ContactPage';

const PAGE_PATHS: Record<PageType, string> = {
  home: '/',
  product: '/product',
  'how-it-works': '/how-it-works',
  banks: '/banks',
  enterprise: '/enterprise',
  security: '/security',
  company: '/company',
  resources: '/resources',
  contact: '/contact',
};

const PATH_TO_PAGE: Record<string, PageType> = Object.fromEntries(
  (Object.entries(PAGE_PATHS) as [PageType, string][]).map(([page, path]) => [path, page])
);

const AppContent: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const path = location.pathname;
  const currentPage: PageType = PATH_TO_PAGE[path] || 'home';

  const handleNavigate = (page: PageType) => {
    const targetPath = PAGE_PATHS[page];
    if (targetPath !== path) navigate(targetPath);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage onNavigate={handleNavigate} />;
      case 'product':
        return <ProductPage onNavigate={handleNavigate} />;
      case 'how-it-works':
        return <HowItWorksPage onNavigate={handleNavigate} />;
      case 'banks':
        return <BanksPage onNavigate={handleNavigate} />;
      case 'enterprise':
        return <EnterprisePage onNavigate={handleNavigate} />;
      case 'security':
        return <SecurityPage onNavigate={handleNavigate} />;
      case 'company':
        return <CompanyPage onNavigate={handleNavigate} />;
      case 'resources':
        return <ResourcesPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage onNavigate={handleNavigate} />;
      default:
        return <HomePage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main>{renderPage()}</main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

const AppLayout: React.FC = () => {
  return <AppContent />;
};

export default AppLayout;
