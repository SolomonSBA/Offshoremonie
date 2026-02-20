import React from 'react';
import {
  Check, ArrowRight, Globe, Code, BarChart3,
  RefreshCw, Building2, Users, Lock, Terminal, Webhook
} from 'lucide-react';
import { IMAGES, PRICING_TIERS, PageType } from '@/lib/constants';

interface ProductPageProps {
  onNavigate: (page: PageType) => void;
}

const ProductPage: React.FC<ProductPageProps> = ({ onNavigate }) => {
  const productFeatures = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Bank API',
      description: 'RESTful API for banks to initiate transfers, check status, and receive webhooks. Sandbox, docs, and SDKs.',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Correspondent Network',
      description: 'Access 180+ corridors via our tier-1 correspondent banking network. No need to build direct relationships.',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Settlement Infrastructure',
      description: 'Real-time settlement rails. Reduce nostro requirements and improve liquidity across currencies.',
    },
    {
      icon: <Webhook className="w-6 h-6" />,
      title: 'Webhooks & Events',
      description: 'Real-time notifications for transfers, settlements, and compliance events. Idempotent, reliable.',
    },
    {
      icon: <RefreshCw className="w-6 h-6" />,
      title: 'Batch Processing',
      description: 'Bulk transfer initiation and settlement. Built for banks and vendors processing high volume.',
    },
    {
      icon: <Building2 className="w-6 h-6" />,
      title: 'White-Label',
      description: 'Vendors can white-label our API. Your branding, your compliance, our infrastructure.',
    },
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Compliance Suite',
      description: 'AML screening, sanctions checking, regulatory reporting. Integrates with your existing compliance stack.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Partner Support',
      description: 'Dedicated technical account managers. 24/7 support for integration and operational queries.',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-20 w-72 h-72 bg-[#00B4D8]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
                Solutions for Banks & Vendors
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
                Modern FX Infrastructure{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
                  for Banks
                </span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg">
                Enable customers to buy, sell, and manage foreign currencies directly within your banking ecosystem. Integrated, scalable, compliance-ready.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center gap-2"
              >
                Request a Demo <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* API Overview */}
            <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-8 border border-white/10">
              <h3 className="text-white font-semibold text-lg mb-6">Integration at a Glance</h3>
              <div className="space-y-4">
                {[
                  { label: 'API Type', value: 'REST + Webhooks' },
                  { label: 'Corridors', value: '180+ countries' },
                  { label: 'Currencies', value: '40+' },
                  { label: 'Settlement', value: 'Real-time' },
                  { label: 'Sandbox', value: 'Available' },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between items-center py-2 border-b border-white/10 last:border-0">
                    <span className="text-gray-400 text-sm">{item.label}</span>
                    <span className="text-white font-medium">{item.value}</span>
                  </div>
                ))}
                <button
                  onClick={() => onNavigate('resources')}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-lg transition-all mt-4 flex items-center justify-center gap-2"
                >
                  <Terminal className="w-5 h-5" />
                  View API Docs
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Product Features Grid */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Enterprise-ready capabilities
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Bank-grade, secure, and integrated. Deploy modern FX services without replacing core infrastructure.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {productFeatures.map((feature, i) => (
              <div
                key={feature.title}
                className="group p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:shadow-gray-200/50 hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mb-5 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0A2540] mb-2">{feature.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Pricing
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Partnership models
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Custom pricing based on volume, corridors, and services. We work with banks and vendors of all sizes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {PRICING_TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative rounded-2xl p-8 transition-all duration-500 ${
                  tier.highlighted
                    ? 'bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] text-white shadow-2xl shadow-[#0A2540]/30 scale-105 border border-[#00D9FF]/30'
                    : 'bg-white border border-gray-200 hover:shadow-xl hover:border-[#00D9FF]/20'
                }`}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] text-sm font-semibold">
                    For Banks
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-2 ${tier.highlighted ? 'text-white' : 'text-[#0A2540]'}`}>
                  {tier.name}
                </h3>
                <p className={`text-sm mb-6 ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                  {tier.description}
                </p>
                <div className="mb-8">
                  <span className={`text-4xl font-bold ${tier.highlighted ? 'text-white' : 'text-[#0A2540]'}`}>
                    {tier.price}
                  </span>
                  {tier.period && (
                    <span className={`text-sm ${tier.highlighted ? 'text-gray-400' : 'text-gray-500'}`}>
                      {tier.period}
                    </span>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {tier.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${tier.highlighted ? 'text-[#00D9FF]' : 'text-green-500'}`} />
                      <span className={`text-sm ${tier.highlighted ? 'text-gray-300' : 'text-gray-600'}`}>
                        {feature}
                      </span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => onNavigate('contact')}
                  className={`w-full py-3.5 rounded-xl font-semibold transition-all duration-300 ${
                    tier.highlighted
                      ? 'bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] hover:shadow-lg hover:shadow-cyan-500/25'
                      : 'border-2 border-[#0A2540] text-[#0A2540] hover:bg-[#0A2540] hover:text-white'
                  }`}
                >
                  {tier.cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dashboard Preview */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Partner portal and reporting
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Monitor settlements, track volume, and access compliance reports. Built for bank operations teams.
            </p>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#00B4D8]/10 rounded-3xl blur-xl" />
            <img
              src={IMAGES.dashboard}
              alt="Offshoremonie Dashboard"
              className="relative rounded-2xl shadow-2xl w-full border border-gray-200"
            />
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
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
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

export default ProductPage;
