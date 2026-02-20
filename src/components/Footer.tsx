import React, { useState } from 'react';
import { Globe, Mail, Phone, MapPin, ArrowRight, Linkedin, Twitter } from 'lucide-react';
import { PageType } from '@/lib/constants';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.includes('@')) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleNav = (page: PageType) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A2540] text-white">
      {/* Newsletter Section */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="grid lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold mb-2">Stay informed</h3>
              <p className="text-gray-400 text-lg">
                Get the latest insights on correspondent banking, API infrastructure, and partnership updates.
              </p>
            </div>
            <form onSubmit={handleSubscribe} className="flex gap-3">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full pl-12 pr-4 py-3.5 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all"
                  required
                />
              </div>
              <button
                type="submit"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all whitespace-nowrap flex items-center gap-2"
              >
                Subscribe <ArrowRight className="w-4 h-4" />
              </button>
            </form>
            {subscribed && (
              <p className="lg:col-start-2 text-[#00D9FF] text-sm font-medium animate-fade-in">
                Thank you for subscribing! Check your inbox for confirmation.
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#00B4D8] flex items-center justify-center">
                <Globe className="w-5 h-5 text-[#0A2540]" />
              </div>
              <span className="text-xl font-bold">
                Offshore<span className="text-[#00D9FF]">monie</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xs">
              Banking infrastructure for banks and vendors. API, correspondent banking, and settlement — connect to 180+ corridors without building it yourself.
            </p>
            <div className="flex gap-3">
              <a href="https://twitter.com/offshoremonie" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#00D9FF] hover:text-[#0A2540] transition-all" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/company/offshoremonie" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#00D9FF] hover:text-[#0A2540] transition-all" aria-label="LinkedIn">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Solutions</h4>
            <ul className="space-y-3">
              {['Bank API', 'Correspondent Banking', 'Vendor White-Label', 'Settlement', 'Compliance'].map((item) => (
                <li key={item}>
                  <button onClick={() => handleNav('product')} className="text-gray-400 hover:text-[#00D9FF] text-sm transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Company</h4>
            <ul className="space-y-3">
              {[
                { label: 'About Us', page: 'company' as PageType },
                { label: 'Careers', page: 'company' as PageType },
                { label: 'Press', page: 'resources' as PageType },
                { label: 'Partners', page: 'banks' as PageType },
                { label: 'Contact', page: 'contact' as PageType },
              ].map((item) => (
                <li key={item.label}>
                  <button onClick={() => handleNav(item.page)} className="text-gray-400 hover:text-[#00D9FF] text-sm transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Resources</h4>
            <ul className="space-y-3">
              {[
                { label: 'Blog', page: 'resources' as PageType },
                { label: 'Documentation', page: 'resources' as PageType },
                { label: 'Help Center', page: 'resources' as PageType },
                { label: 'Security', page: 'security' as PageType },
                { label: 'Status Page', page: 'resources' as PageType },
              ].map((item) => (
                <li key={item.label}>
                  <button onClick={() => handleNav(item.page)} className="text-gray-400 hover:text-[#00D9FF] text-sm transition-colors">
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider text-gray-300 mb-4">Legal</h4>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms of Service', 'Cookie Policy', 'AML Policy', 'Licenses'].map((item) => (
                <li key={item}>
                  <button onClick={() => handleNav('security')} className="text-gray-400 hover:text-[#00D9FF] text-sm transition-colors">
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Contact Info */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row gap-6 md:gap-12">
          <a href="https://maps.google.com/?q=London+United+Kingdom" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#00D9FF] transition-colors">
            <MapPin className="w-4 h-4 text-[#00D9FF]" />
            <span>London, United Kingdom</span>
          </a>
          <a href="tel:+442079460958" className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#00D9FF] transition-colors">
            <Phone className="w-4 h-4 text-[#00D9FF]" />
            <span>+234 (0) 807 739 4817</span>
          </a>
          <a href="mailto:contact@sterlingprong.com" className="flex items-center gap-3 text-gray-400 text-sm hover:text-[#00D9FF] transition-colors">
            <Mail className="w-4 h-4 text-[#00D9FF]" />
            <span>contact@sterlingprong.com</span>
          </a>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Offshoremonie. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-gray-500 text-xs">
            <span>Regulated by FCA</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span>PCI DSS Compliant</span>
            <span className="w-1 h-1 rounded-full bg-gray-600" />
            <span>SOC 2 Certified</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
