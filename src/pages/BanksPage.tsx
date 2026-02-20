import React, { useState } from 'react';
import {
  ArrowRight, Building2, Globe, Shield, Search,
  Filter, MapPin, Check, ChevronRight, Landmark
} from 'lucide-react';
import { IMAGES, PARTNER_BANKS, PageType } from '@/lib/constants';

interface BanksPageProps {
  onNavigate: (page: PageType) => void;
}

const BanksPage: React.FC<BanksPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRegion, setSelectedRegion] = useState('All');
  const [selectedType, setSelectedType] = useState('All');

  const regions = ['All', 'North America', 'Europe', 'Asia Pacific'];
  const types = ['All', 'Commercial', 'Investment', 'Private'];

  const filteredBanks = PARTNER_BANKS.filter((bank) => {
    const matchesSearch = bank.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRegion = selectedRegion === 'All' || bank.region === selectedRegion;
    const matchesType = selectedType === 'All' || bank.type === selectedType;
    return matchesSearch && matchesRegion && matchesType;
  });

  const bankColors = [
    'from-blue-500/10 to-blue-600/10',
    'from-emerald-500/10 to-emerald-600/10',
    'from-purple-500/10 to-purple-600/10',
    'from-amber-500/10 to-amber-600/10',
    'from-rose-500/10 to-rose-600/10',
    'from-cyan-500/10 to-cyan-600/10',
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
            Banking Partners
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Liquidity & Settlement{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              Network
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Tier-1 banking partners power our FX infrastructure. Liquidity-enabled, bank-grade, and enterprise-ready.
          </p>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: '16+', label: 'Banking Partners' },
              { value: '2', label: 'Continents Covered' },
              { value: '$2.5B+', label: 'Monthly Volume' },
              { value: '99.99%', label: 'Settlement Rate' },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div className="text-3xl font-bold text-[#0A2540]">{stat.value}</div>
                <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bank Network */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Our Banking Network
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Explore our network of partner banks that power seamless cross-border transactions.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-col md:flex-row gap-4 mb-10">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search banks..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all"
              />
            </div>
            <div className="flex gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                <MapPin className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="bg-transparent text-sm font-medium text-[#0A2540] focus:outline-none cursor-pointer"
                >
                  {regions.map((r) => (
                    <option key={r} value={r}>{r === 'All' ? 'All Regions' : r}</option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2 bg-gray-50 rounded-xl px-4 py-2 border border-gray-200">
                <Filter className="w-4 h-4 text-gray-400" />
                <select
                  value={selectedType}
                  onChange={(e) => setSelectedType(e.target.value)}
                  className="bg-transparent text-sm font-medium text-[#0A2540] focus:outline-none cursor-pointer"
                >
                  {types.map((t) => (
                    <option key={t} value={t}>{t === 'All' ? 'All Types' : t}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <p className="text-gray-500 text-sm mb-6">
            Showing {filteredBanks.length} of {PARTNER_BANKS.length} banking partners
          </p>

          {/* Banks Grid */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {filteredBanks.map((bank, i) => (
              <div
                key={bank.name}
                className="group p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500 cursor-pointer"
              >
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${bankColors[i % bankColors.length]} flex items-center justify-center mb-4`}>
                  <Landmark className="w-6 h-6 text-[#0A2540]" />
                </div>
                <h3 className="font-bold text-[#0A2540] mb-1">{bank.name}</h3>
                <div className="flex items-center gap-2 text-sm text-gray-500 mb-1">
                  <MapPin className="w-3 h-3" />
                  {bank.region}
                </div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#0A2540]/5 text-[#0A2540] text-xs font-medium">
                  {bank.type}
                </span>
              </div>
            ))}
          </div>

          {filteredBanks.length === 0 && (
            <div className="text-center py-16">
              <Building2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No banks match your search criteria. Try adjusting your filters.</p>
            </div>
          )}
        </div>
      </section>

      {/* Bank Images */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Global infrastructure you can trust
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {IMAGES.banks.map((img, i) => (
              <div key={i} className="relative rounded-2xl overflow-hidden group">
                <img src={img} alt={`Banking partner ${i + 1}`} className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/80 to-transparent" />
                <div className="absolute bottom-4 left-4">
                  <p className="text-white font-semibold text-sm">{['London', 'Lagos'][i]}</p>
                  <p className="text-gray-300 text-xs">Regional Hub</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA - per blueprint */}
      <section className="py-20 lg:py-28 bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#00B4D8]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to modernize your FX infrastructure?
          </h2>
          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            This platform helps your bank modernize FX without losing control.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
            >
              Schedule Demo <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300"
            >
              Contact Partnership Team
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default BanksPage;
