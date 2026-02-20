import React, { useState } from 'react';
import {
  ArrowRight, Building2, Code, Shield, Zap, Globe,
  Users, BarChart3, Lock, Server, Cpu, Database,
  Check, ChevronRight, Layers, GitBranch, Terminal
} from 'lucide-react';
import { IMAGES, PageType } from '@/lib/constants';

interface EnterprisePageProps {
  onNavigate: (page: PageType) => void;
}

const EnterprisePage: React.FC<EnterprisePageProps> = ({ onNavigate }) => {
  const [activeTab, setActiveTab] = useState(0);

  const enterpriseFeatures = [
    {
      icon: <Code className="w-6 h-6" />,
      title: 'Powerful REST API',
      description: 'Full-featured API with webhooks, batch processing, and real-time event streaming.',
    },
    {
      icon: <Server className="w-6 h-6" />,
      title: 'On-Premise Deployment',
      description: 'Deploy within your own infrastructure for maximum control and compliance.',
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: 'Enterprise Security',
      description: 'SOC 2 Type II, PCI DSS Level 1, ISO 27001 certified with custom security policies.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Team Management',
      description: 'Role-based access, approval workflows, and comprehensive audit trails.',
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Advanced Analytics',
      description: 'Real-time dashboards, custom reports, and predictive analytics for treasury management.',
    },
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'White-Label Solutions',
      description: 'Fully customizable payment experience branded to your organization.',
    },
  ];

  const caseStudies = [
    {
      company: 'Regional Bank Asia',
      industry: 'Banking',
      challenge: 'Needed correspondent access to 50+ corridors without building direct relationships.',
      solution: 'Integrated Offshoremonie API. Access to tier-1 correspondent network with real-time settlement.',
      result: 'Launched in 4 weeks. 40% reduction in nostro requirements. Now serving 180+ corridors.',
      image: IMAGES.business[0],
    },
    {
      company: 'Pan-African Payment Processor',
      industry: 'Fintech Vendor',
      challenge: 'White-label cross-border capability for their bank clients.',
      solution: 'White-label API integration. Their branding, our infrastructure. Compliance and settlement included.',
      result: 'Go-live in 6 weeks. Processing $50M+ monthly. 12 bank clients onboarded.',
      image: IMAGES.business[1],
    },
    {
      company: 'European Commercial Bank',
      industry: 'Banking',
      challenge: 'Legacy SWIFT-only. Needed API-first settlement for digital channels.',
      solution: 'API integration with webhooks. Real-time settlement. AML and compliance suite.',
      result: 'Settlement from 3 days to real-time. Digital channel launched in 8 weeks.',
      image: IMAGES.business[2],
    },
  ];

  const apiExample = `// Initialize Offshoremonie SDK
const offshore = new Offshoremonie({
  apiKey: 'sk_live_...',
  environment: 'production'
});

// Create a transfer
const transfer = await offshore.transfers.create({
  amount: 10000,
  currency: 'USD',
  destination: {
    currency: 'EUR',
    bank_account: 'DE89370400440532013000'
  },
  reference: 'INV-2026-001',
  callback_url: 'https://your-app.com/webhook'
});

console.log(transfer.id); // txn_1a2b3c4d
console.log(transfer.status); // 'processing'`;

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#00B4D8]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
                Enterprise Solutions
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
                Enterprise FX{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
                  Infrastructure
                </span>
              </h1>
              <p className="text-gray-300 text-lg mb-8 max-w-lg">
                Scalable, compliance-ready infrastructure for large institutions. Custom API limits, on-premise deployment, dedicated support.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  Request a Demo <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('product')}
                  className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-all duration-300"
                >
                  View API Docs
                </button>
              </div>
            </div>
            <div className="hidden lg:block">
              <img
                src={IMAGES.enterprise}
                alt="Enterprise infrastructure"
                className="rounded-2xl shadow-2xl border border-white/10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Enterprise Features */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Enterprise Features
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Built for enterprise demands
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {enterpriseFeatures.map((feature) => (
              <div
                key={feature.title}
                className="group p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mb-6 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* API Preview */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
                Developer Experience
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
                Integrate in minutes, not months
              </h2>
              <p className="text-gray-500 text-lg mb-8">
                Our developer-first API is designed for rapid integration. Comprehensive documentation, SDKs in 6 languages, and a full sandbox environment.
              </p>
              <div className="space-y-4 mb-8">
                {[
                  'RESTful API with JSON responses',
                  'Webhooks for real-time event notifications',
                  'SDKs for Node.js, Python, Java, Go, PHP, Ruby',
                  'Sandbox environment with test credentials',
                  'Idempotent requests for safe retries',
                  'Rate limiting with generous quotas',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    <span className="text-gray-600">{item}</span>
                  </div>
                ))}
              </div>
              <button
                onClick={() => onNavigate('resources')}
                className="px-6 py-3 rounded-xl bg-[#0A2540] text-white font-semibold hover:bg-[#0D2F4F] transition-all flex items-center gap-2"
              >
                <Terminal className="w-4 h-4" />
                Explore API Docs
              </button>
            </div>

            {/* Code Preview */}
            <div className="bg-[#0A2540] rounded-2xl p-6 shadow-2xl border border-white/10 overflow-hidden">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-red-400" />
                <div className="w-3 h-3 rounded-full bg-yellow-400" />
                <div className="w-3 h-3 rounded-full bg-green-400" />
                <span className="ml-3 text-gray-500 text-xs font-mono">transfer.js</span>
              </div>
              <pre className="text-sm font-mono overflow-x-auto">
                <code className="text-gray-300">
                  {apiExample.split('\n').map((line, i) => (
                    <div key={i} className="leading-relaxed">
                      {line.startsWith('//') ? (
                        <span className="text-gray-500">{line}</span>
                      ) : line.includes('const ') ? (
                        <span>
                          <span className="text-purple-400">const </span>
                          <span className="text-blue-300">{line.replace('const ', '').split(' =')[0]}</span>
                          <span className="text-gray-300">{' =' + line.split('=').slice(1).join('=')}</span>
                        </span>
                      ) : line.includes('console.log') ? (
                        <span className="text-yellow-300">{line}</span>
                      ) : (
                        <span>{line}</span>
                      )}
                    </div>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Case Studies
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Trusted by industry leaders
            </h2>
          </div>

          <div className="space-y-6">
            {caseStudies.map((study, i) => (
              <div
                key={study.company}
                className={`rounded-2xl border border-gray-100 overflow-hidden transition-all duration-500 ${
                  activeTab === i ? 'shadow-xl bg-white' : 'bg-gray-50 hover:shadow-lg cursor-pointer'
                }`}
                onClick={() => setActiveTab(i)}
              >
                <div className="grid lg:grid-cols-3 gap-0">
                  <div className="lg:col-span-2 p-8 lg:p-10">
                    <div className="flex items-center gap-3 mb-4">
                      <span className="px-3 py-1 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-xs font-medium">
                        {study.industry}
                      </span>
                    </div>
                    <h3 className="text-2xl font-bold text-[#0A2540] mb-4">{study.company}</h3>
                    <div className="space-y-4">
                      <div>
                        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Challenge</p>
                        <p className="text-gray-600">{study.challenge}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider mb-1">Solution</p>
                        <p className="text-gray-600">{study.solution}</p>
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-[#00B4D8] uppercase tracking-wider mb-1">Result</p>
                        <p className="text-[#0A2540] font-semibold">{study.result}</p>
                      </div>
                    </div>
                  </div>
                  <div className="hidden lg:block">
                    <img
                      src={study.image}
                      alt={study.company}
                      className="w-full h-full object-cover"
                    />
                  </div>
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
              className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center justify-center gap-2"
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

export default EnterprisePage;
