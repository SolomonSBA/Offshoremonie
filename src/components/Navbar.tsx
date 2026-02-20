import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, ChevronDown } from 'lucide-react';
import { NAV_ITEMS, PageType } from '@/lib/constants';

interface NavbarProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (page: PageType) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <button
              onClick={() => handleNav('home')}
              className="flex items-center gap-2 group"
            >
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#0A2540] to-[#00D9FF] flex items-center justify-center">
                <Globe className="w-5 h-5 text-white" />
              </div>
              <span
                className={`text-xl font-bold tracking-tight transition-colors ${
                  isScrolled ? 'text-[#0A2540]' : 'text-white'
                }`}
              >
                Offshore<span className="text-[#00D9FF]">monie</span>
              </span>
            </button>

            {/* Desktop Nav */}
            <div className="hidden xl:flex items-center gap-1">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.page}
                  onClick={() => handleNav(item.page)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    currentPage === item.page
                      ? isScrolled
                        ? 'text-[#0A2540] bg-gray-100'
                        : 'text-white bg-white/15'
                      : isScrolled
                      ? 'text-gray-600 hover:text-[#0A2540] hover:bg-gray-50'
                      : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* CTA Button - per blueprint: Demo Request Button */}
            <div className="hidden xl:flex items-center">
              <button
                onClick={() => handleNav('contact')}
                className="px-5 py-2.5 rounded-lg bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] text-sm font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5"
              >
                Request Demo
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`xl:hidden p-2 rounded-lg transition-colors ${
                isScrolled ? 'text-[#0A2540] hover:bg-gray-100' : 'text-white hover:bg-white/10'
              }`}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 xl:hidden">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="absolute top-0 right-0 w-full max-w-sm h-full bg-white shadow-2xl animate-slide-in-right overflow-y-auto">
            <div className="p-6 pt-20">
              <div className="space-y-1">
                {NAV_ITEMS.map((item) => (
                  <button
                    key={item.page}
                    onClick={() => handleNav(item.page)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-base font-medium transition-all ${
                      currentPage === item.page
                        ? 'text-[#0A2540] bg-cyan-50 border-l-4 border-[#00D9FF]'
                        : 'text-gray-600 hover:text-[#0A2540] hover:bg-gray-50'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              <div className="mt-8">
                <button
                  onClick={() => { setMobileMenuOpen(false); handleNav('contact'); }}
                  className="w-full px-4 py-3 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-lg transition-all"
                >
                  Request Demo
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
