import React, { useState } from 'react';
import {
  Shield, Lock, Eye, Key, Server, FileCheck,
  ArrowRight, Check, AlertTriangle, Fingerprint,
  ShieldCheck, Globe, Database, Scan
} from 'lucide-react';
import { IMAGES, SECURITY_CERTS, PageType } from '@/lib/constants';

interface SecurityPageProps {
  onNavigate: (page: PageType) => void;
}

const SecurityPage: React.FC<SecurityPageProps> = ({ onNavigate }) => {
  const [activeLayer, setActiveLayer] = useState(0);

  const securityLayers = [
    {
      icon: <Lock className="w-6 h-6" />,
      title: 'Encryption',
      description: 'All data is encrypted using 256-bit AES encryption at rest and TLS 1.3 in transit. We use hardware security modules (HSMs) for key management.',
      details: ['256-bit AES encryption at rest', 'TLS 1.3 for data in transit', 'HSM-based key management', 'Perfect forward secrecy'],
    },
    {
      icon: <Fingerprint className="w-6 h-6" />,
      title: 'Authentication',
      description: 'Multi-factor authentication with biometric support, hardware security keys, and adaptive risk-based authentication.',
      details: ['Multi-factor authentication (MFA)', 'Biometric verification', 'Hardware security key support', 'Adaptive risk scoring'],
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Monitoring',
      description: '24/7 real-time threat monitoring with AI-powered anomaly detection and automated incident response.',
      details: ['24/7 SOC monitoring', 'AI-powered threat detection', 'Automated incident response', 'Real-time alerting'],
    },
    {
      icon: <FileCheck className="w-6 h-6" />,
      title: 'Compliance',
      description: 'Full regulatory compliance across multiple jurisdictions with automated reporting and audit trails.',
      details: ['AML/KYC procedures', 'Sanctions screening', 'Regulatory reporting', 'Complete audit trails'],
    },
  ];

  const securityMetrics = [
    { value: '0', label: 'Security Breaches', sublabel: 'Since inception' },
    { value: '99.99%', label: 'Uptime', sublabel: 'Platform availability' },
    { value: '<50ms', label: 'Threat Response', sublabel: 'Average detection time' },
    { value: '24/7', label: 'Monitoring', sublabel: 'SOC operations' },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-[#00D9FF]/3 rounded-full blur-[100px]" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-sm font-medium mb-6">
            <ShieldCheck className="w-4 h-4" />
            <span>All systems operational</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Security is not a feature.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              It's our foundation.
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            Bank-grade security infrastructure protecting every transaction, every account, and every byte of data — 24 hours a day, 365 days a year.
          </p>
          <button
            onClick={() => onNavigate('contact')}
            className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 inline-flex items-center gap-2"
          >
            Request a Demo <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Security Metrics */}
      <section className="bg-[#0A2540] border-t border-white/5 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {securityMetrics.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-3xl sm:text-4xl font-bold text-[#00D9FF] mb-1">{metric.value}</div>
                <div className="text-white font-medium text-sm">{metric.label}</div>
                <div className="text-gray-500 text-xs">{metric.sublabel}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Layers */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Defense in Depth
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Multi-layered security architecture
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Our security model implements defense in depth — multiple overlapping layers of protection.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Layer Selector */}
            <div className="space-y-4">
              {securityLayers.map((layer, i) => (
                <div
                  key={layer.title}
                  onClick={() => setActiveLayer(i)}
                  className={`p-6 rounded-2xl cursor-pointer transition-all duration-500 ${
                    activeLayer === i
                      ? 'bg-gradient-to-r from-[#0A2540] to-[#0D2F4F] shadow-xl'
                      : 'bg-gray-50 border border-gray-100 hover:bg-gray-100'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      activeLayer === i ? 'bg-[#00D9FF]/20 text-[#00D9FF]' : 'bg-white text-[#0A2540] border border-gray-200'
                    }`}>
                      {layer.icon}
                    </div>
                    <div>
                      <h3 className={`text-lg font-bold mb-1 ${activeLayer === i ? 'text-white' : 'text-[#0A2540]'}`}>
                        {layer.title}
                      </h3>
                      <p className={`text-sm leading-relaxed ${activeLayer === i ? 'text-gray-300' : 'text-gray-500'}`}>
                        {layer.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Layer Details */}
            <div className="sticky top-32">
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF]">
                    {securityLayers[activeLayer].icon}
                  </div>
                  <h3 className="text-2xl font-bold text-[#0A2540]">{securityLayers[activeLayer].title}</h3>
                </div>
                <p className="text-gray-600 mb-6 leading-relaxed">{securityLayers[activeLayer].description}</p>
                <div className="space-y-3">
                  {securityLayers[activeLayer].details.map((detail) => (
                    <div key={detail} className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100">
                      <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                      <span className="text-gray-700 font-medium text-sm">{detail}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-6">
                <img
                  src={IMAGES.security[activeLayer % IMAGES.security.length]}
                  alt="Security visualization"
                  className="rounded-2xl w-full shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Certifications
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Industry-leading compliance
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SECURITY_CERTS.map((cert, i) => (
              <div
                key={cert.name}
                className="p-6 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-green-500/10 to-green-600/10 flex items-center justify-center mb-4">
                  <ShieldCheck className="w-6 h-6 text-green-600" />
                </div>
                <h3 className="text-lg font-bold text-[#0A2540] mb-2">{cert.name}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{cert.description}</p>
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

export default SecurityPage;
