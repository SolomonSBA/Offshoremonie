import React, { useRef } from 'react';
import {
  Globe, Wallet, Shield, Code, ArrowRight, ChevronDown,
  Lock, Clock, Layers, Server, Building2
} from 'lucide-react';
import { IMAGES, FEATURES, PageType } from '@/lib/constants';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
}

const iconMap: Record<string, React.ReactNode> = {
  globe: <Globe className="w-6 h-6" />,
  wallet: <Wallet className="w-6 h-6" />,
  shield: <Shield className="w-6 h-6" />,
  code: <Code className="w-6 h-6" />,
};

// Homepage flow per blueprint: Hero → Problem → Solution → Capabilities → Use Cases → Trust → Architecture → Deployment → CTA
const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  const useCases = [
    {
      title: 'Nigerian importer paying Chinese suppliers',
      description: "A Nigerian importer settles invoices with Chinese suppliers in CNY directly through their bank's FX platform. No manual wire instructions, no correspondent delays.",
      image: IMAGES.business[0],
    },
    {
      title: 'Student paying tuition abroad',
      description: 'A student pays university fees in GBP from their local bank account. Seamless conversion, transparent pricing, and funds delivered on time.',
      image: IMAGES.business[1],
    },
    {
      title: 'Freelancer receiving foreign income',
      description: 'A freelancer receives USD payments from international clients. Funds are converted and settled in local currency automatically.',
      image: IMAGES.business[2],
    },
  ];

  const deploymentSteps = [
    { step: 1, title: 'Integration', desc: 'Connect your core banking systems via our API' },
    { step: 2, title: 'Testing', desc: 'Validate in sandbox with full compliance checks' },
    { step: 3, title: 'Pilot', desc: 'Limited rollout with selected corridors' },
    { step: 4, title: 'Launch', desc: 'Full production deployment' },
    { step: 5, title: 'Scale', desc: 'Expand corridors and volume with dedicated support' },
  ];

  if (!FEATURES.some(f => f.icon === 'globe')) {
    // Ensure iconMap has all needed
  }

  return (
    <div className="overflow-hidden">
      {/* 1. Hero Section - per blueprint */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] overflow-hidden"
      >
        <div className="absolute inset-0 opacity-20 bg-cover bg-center" style={{ backgroundImage: `url(${IMAGES.hero})` }} />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A2540]/60 via-transparent to-[#0A2540]" />
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-72 h-72 bg-[#00D9FF]/5 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#00B4D8]/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '1.5s' }} />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-0">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-[1.1] mb-6">
                Modern FX Infrastructure{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
                  Built for Banks
                </span>
              </h1>
              <p className="text-lg sm:text-xl text-gray-300 leading-relaxed mb-10 max-w-xl mx-auto lg:mx-0">
                Deliver seamless foreign exchange services to customers while maintaining full control, compliance, and operational oversight.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold text-lg hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2"
                >
                  Request a Demo <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate('contact')}
                  className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold text-lg hover:bg-white/10 transition-all duration-300 backdrop-blur-sm"
                >
                  Partner with Offshoremonie
                </button>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative animate-float">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/20 to-[#00B4D8]/20 rounded-2xl blur-xl" />
                <img src={IMAGES.dashboard} alt="Banking interface" className="relative rounded-2xl shadow-2xl shadow-black/50 border border-white/10" />
              </div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 animate-bounce">
          <span className="text-xs">Scroll to explore</span>
          <ChevronDown className="w-5 h-5" />
        </div>
      </section>

      {/* 2. Problem Section - per blueprint */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0A2540] mb-6 text-center">
            Banks face growing demand for seamless cross-border financial services while legacy FX systems slow operations and increase costs.
          </h2>
          <p className="text-gray-500 text-lg text-center max-w-2xl mx-auto">
            Your customers expect modern foreign exchange. Your infrastructure was built for a different era.
          </p>
        </div>
      </section>

      {/* 3. Solution Section - per blueprint */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
                Offshoremonie enables banks to deploy modern foreign exchange services without replacing core infrastructure.
              </h2>
              <p className="text-gray-500 text-lg mb-8">
                Integrated, scalable, and compliance-ready. Your bank retains full control. We provide the infrastructure.
              </p>
              <button
                onClick={() => onNavigate('contact')}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-lg hover:shadow-cyan-500/25 transition-all"
              >
                Request a Demo <ArrowRight className="w-5 h-5 inline ml-2" />
              </button>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#00B4D8]/10 rounded-3xl blur-xl" />
              <img src={IMAGES.enterprise} alt="Product dashboard" className="relative rounded-2xl shadow-2xl w-full" />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Capabilities Section - per blueprint: 4 feature cards */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Capabilities
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Enterprise-ready infrastructure for banks.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FEATURES.map((feature, i) => (
              <div
                key={feature.title}
                className="p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mb-6">
                  {iconMap[feature.icon]}
                </div>
                <h3 className="text-xl font-bold text-[#0A2540] mb-3">{feature.title}</h3>
                <p className="text-gray-500 leading-relaxed text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Use Cases Section - per blueprint: outcomes, not features */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Use Cases
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Real outcomes for your customers.
            </p>
          </div>
          <div className="space-y-16">
            {useCases.map((uc, i) => (
              <div
                key={uc.title}
                className={`grid lg:grid-cols-2 gap-12 items-center ${i % 2 === 1 ? 'lg:grid-flow-dense' : ''}`}
              >
                <div className={i % 2 === 1 ? 'lg:col-start-2' : ''}>
                  <h3 className="text-2xl font-bold text-[#0A2540] mb-4">{uc.title}</h3>
                  <p className="text-gray-500 text-lg leading-relaxed">{uc.description}</p>
                </div>
                <div className={`relative ${i % 2 === 1 ? 'lg:col-start-1 lg:row-start-1' : ''}`}>
                  <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#00B4D8]/10 rounded-3xl blur-xl" />
                  <img src={uc.image} alt={uc.title} className="relative rounded-2xl shadow-xl w-full" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Trust Section - per blueprint */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Trust
            </h2>
          </div>
          <div className="grid sm:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mx-auto mb-4">
                <Shield className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#0A2540] mb-2">Security Assurances</h3>
              <p className="text-gray-500 text-sm">Bank-grade encryption, SOC 2 Type II, PCI DSS Level 1, ISO 27001.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mx-auto mb-4">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#0A2540] mb-2">Operational Uptime</h3>
              <p className="text-gray-500 text-sm">99.99% SLA. Enterprise-grade reliability.</p>
            </div>
            <div className="p-8 rounded-2xl bg-gray-50 border border-gray-100 text-center">
              <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mx-auto mb-4">
                <Lock className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-bold text-[#0A2540] mb-2">Compliance Readiness</h3>
              <p className="text-gray-500 text-sm">AML, KYC, regulatory reporting. Built for banks.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Architecture Section - per blueprint: Bank Core → Offshoremonie Layer → Liquidity Providers → Settlement Network */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Architecture
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              How Offshoremonie integrates with your bank.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-6">
              <div className="p-6 rounded-2xl bg-white border-2 border-[#0A2540] text-center w-full lg:w-48">
                <Building2 className="w-10 h-10 text-[#0A2540] mx-auto mb-3" />
                <h3 className="font-bold text-[#0A2540] text-sm">Bank Core System</h3>
              </div>
              <ArrowRight className="w-6 h-6 text-[#00D9FF] flex-shrink-0 rotate-90 lg:rotate-0" />
              <div className="p-6 rounded-2xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] text-white text-center w-full lg:w-48 border-2 border-[#00D9FF]/50">
                <Layers className="w-10 h-10 text-[#00D9FF] mx-auto mb-3" />
                <h3 className="font-bold text-sm">Offshoremonie Layer</h3>
              </div>
              <ArrowRight className="w-6 h-6 text-[#00D9FF] flex-shrink-0 rotate-90 lg:rotate-0" />
              <div className="p-6 rounded-2xl bg-white border-2 border-gray-200 text-center w-full lg:w-48">
                <Server className="w-10 h-10 text-[#0A2540] mx-auto mb-3" />
                <h3 className="font-bold text-[#0A2540] text-sm">Liquidity Providers</h3>
              </div>
              <ArrowRight className="w-6 h-6 text-[#00D9FF] flex-shrink-0 rotate-90 lg:rotate-0" />
              <div className="p-6 rounded-2xl bg-white border-2 border-gray-200 text-center w-full lg:w-48">
                <Globe className="w-10 h-10 text-[#0A2540] mx-auto mb-3" />
                <h3 className="font-bold text-[#0A2540] text-sm">Settlement Network</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Deployment Journey Section - per blueprint: Integration → Testing → Pilot → Launch → Scale */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Deployment Journey
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              From integration to scale.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gray-200 hidden sm:block" />
            <div className="space-y-8">
              {deploymentSteps.map((step, i) => (
                <div key={step.step} className="relative flex gap-6 items-start">
                  <div className="absolute left-8 w-4 h-4 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] border-4 border-white shadow -translate-x-1/2 mt-1.5 hidden sm:block" />
                  <div className="ml-0 sm:ml-16 flex-1">
                    <span className="text-[#00D9FF] font-bold text-sm">Step {step.step}</span>
                    <h3 className="text-xl font-bold text-[#0A2540] mt-1">{step.title}</h3>
                    <p className="text-gray-500 mt-1">{step.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Final CTA Section - per blueprint */}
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

export default HomePage;
