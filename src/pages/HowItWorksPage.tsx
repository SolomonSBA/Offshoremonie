import React, { useState } from 'react';
import {
  ArrowRight, Code, CheckCircle, Clock, DollarSign, Shield, Zap, Globe
} from 'lucide-react';
import { IMAGES, HOW_IT_WORKS_STEPS, PageType } from '@/lib/constants';

interface HowItWorksPageProps {
  onNavigate: (page: PageType) => void;
}

const stepIcons = [
  <Code className="w-7 h-7" />,
  <Shield className="w-7 h-7" />,
  <Zap className="w-7 h-7" />,
  <CheckCircle className="w-7 h-7" />,
  <Globe className="w-7 h-7" />,
];

const HowItWorksPage: React.FC<HowItWorksPageProps> = ({ onNavigate }) => {
  const [activeStep, setActiveStep] = useState(0);

  const comparisonData = [
    { feature: 'Settlement Speed', traditional: '3-5 business days', offshoremonie: 'Real-time' },
    { feature: 'Corridor Access', traditional: 'Build direct relationships', offshoremonie: '180+ via API' },
    { feature: 'Integration', traditional: 'SWIFT, manual', offshoremonie: 'REST API + Webhooks' },
    { feature: 'Compliance', traditional: 'In-house only', offshoremonie: 'Built-in AML + reporting' },
    { feature: 'Nostro Requirements', traditional: 'High', offshoremonie: 'Reduced via settlement' },
    { feature: 'White-Label', traditional: 'Not available', offshoremonie: 'For vendors' },
    { feature: 'Support', traditional: 'Business hours', offshoremonie: '24/7 dedicated' },
    { feature: 'Time to Market', traditional: 'Months', offshoremonie: 'Weeks' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 left-10 w-72 h-72 bg-[#00D9FF]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-10 right-10 w-96 h-96 bg-[#00B4D8]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
            How It Works
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Deployment Journey{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              for Banks
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Integration → Testing → Pilot → Launch → Scale. Enterprise-ready onboarding with full operational oversight.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            Request a Demo <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Steps Section */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Steps List */}
            <div className="space-y-4">
              {HOW_IT_WORKS_STEPS.map((step, i) => (
                <div
                  key={step.step}
                  onClick={() => setActiveStep(i)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 ${
                    activeStep === i
                      ? 'bg-gradient-to-r from-[#0A2540] to-[#0D2F4F] shadow-xl shadow-[#0A2540]/20'
                      : 'bg-gray-50 hover:bg-gray-100 border border-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                        activeStep === i
                          ? 'bg-[#00D9FF]/20 text-[#00D9FF]'
                          : 'bg-white text-[#0A2540] border border-gray-200'
                      }`}
                    >
                      {stepIcons[i]}
                    </div>
                    <div>
                      <div className={`text-xs font-semibold uppercase tracking-wider mb-1 ${
                        activeStep === i ? 'text-[#00D9FF]' : 'text-gray-400'
                      }`}>
                        Step {step.step}
                      </div>
                      <h3 className={`text-xl font-bold mb-2 ${
                        activeStep === i ? 'text-white' : 'text-[#0A2540]'
                      }`}>
                        {step.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${
                        activeStep === i ? 'text-gray-300' : 'text-gray-500'
                      }`}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Visual */}
            <div className="sticky top-32">
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#00B4D8]/10 rounded-3xl blur-xl" />
                <img
                  src={IMAGES.business[activeStep % IMAGES.business.length]}
                  alt={HOW_IT_WORKS_STEPS[activeStep].title}
                  className="relative rounded-2xl shadow-2xl w-full transition-all duration-500"
                />
                {/* Step indicator overlay */}
                <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-xl rounded-xl p-4 border border-white/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#00D9FF] to-[#00B4D8] flex items-center justify-center text-[#0A2540] font-bold">
                      {activeStep + 1}
                    </div>
                    <div>
                      <p className="font-semibold text-[#0A2540]">{HOW_IT_WORKS_STEPS[activeStep].title}</p>
                      <p className="text-gray-500 text-sm">Enterprise deployment timeline</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Comparison
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Why banks and vendors choose us
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              See how Offshoremonie compares to building correspondent relationships in-house.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
            <div className="grid grid-cols-3 bg-gray-50 border-b border-gray-100">
              <div className="p-5 font-semibold text-[#0A2540]">Feature</div>
              <div className="p-5 font-semibold text-gray-500 text-center">Traditional Banks</div>
              <div className="p-5 font-semibold text-[#00B4D8] text-center">Offshoremonie</div>
            </div>
            {comparisonData.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-3 ${i < comparisonData.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-gray-50 transition-colors`}
              >
                <div className="p-5 font-medium text-[#0A2540] text-sm">{row.feature}</div>
                <div className="p-5 text-gray-500 text-sm text-center">{row.traditional}</div>
                <div className="p-5 text-[#0A2540] text-sm text-center font-medium flex items-center justify-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                  {row.offshoremonie}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Speed Highlights */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: <Zap className="w-6 h-6" />, title: 'Real-time', desc: 'Settlement speed' },
              { icon: <Globe className="w-6 h-6" />, title: '180+ Corridors', desc: 'Via API' },
              { icon: <DollarSign className="w-6 h-6" />, title: 'Weeks', desc: 'Not months to integrate' },
              { icon: <Shield className="w-6 h-6" />, title: '99.99% Uptime', desc: 'SLA-backed' },
            ].map((item) => (
              <div key={item.title} className="text-center p-8 rounded-2xl bg-gray-50 border border-gray-100 hover:shadow-lg hover:border-[#00D9FF]/20 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mx-auto mb-4">
                  {item.icon}
                </div>
                <h3 className="text-2xl font-bold text-[#0A2540] mb-1">{item.title}</h3>
                <p className="text-gray-500">{item.desc}</p>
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

export default HowItWorksPage;
