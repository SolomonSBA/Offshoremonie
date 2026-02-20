import React from 'react';
import {
  ArrowRight, Globe, Users, Target, Heart, Award,
  MapPin, Calendar, TrendingUp, Building2, Briefcase
} from 'lucide-react';
import { IMAGES, TEAM_MEMBERS, PageType } from '@/lib/constants';

interface CompanyPageProps {
  onNavigate: (page: PageType) => void;
}

const CompanyPage: React.FC<CompanyPageProps> = ({ onNavigate }) => {
  const values = [
    {
      icon: <Globe className="w-6 h-6" />,
      title: 'Global First',
      description: 'We build for the world, not just one market. Every decision considers our diverse global user base.',
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Partner First',
      description: 'Banks and vendors are our partners. Their success is our success. We build for their needs.',
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: 'Relentless Innovation',
      description: 'We push boundaries and challenge the status quo in financial technology.',
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: 'Trust & Transparency',
      description: 'No hidden fees, no surprises. We believe in radical transparency in everything.',
    },
  ];

  const milestones = [
    { year: '2019', title: 'Founded', desc: 'Offshoremonie founded in London with a mission to democratize global payments.' },
    { year: '2020', title: 'FCA License', desc: 'Received FCA authorization and launched banking infrastructure service.' },
    { year: '2021', title: 'Series A', desc: 'Raised $25M Series A. Launched business accounts and API platform.' },
    { year: '2022', title: 'Global Expansion', desc: 'Expanded to 100+ countries. Partnered with 10 tier-1 banks.' },
    { year: '2023', title: 'Enterprise Launch', desc: 'Launched enterprise platform. Processed $1B+ in annual volume.' },
    { year: '2024', title: 'Series B', desc: 'Raised $75M Series B. Expanded to 180+ countries.' },
    { year: '2025', title: '16+ Bank Partners', desc: 'Connected 16+ banks and vendors. Launched white-label and on-premise options.' },
    { year: '2026', title: 'The Future', desc: 'Continuing to build the future of cross-border payments.' },
  ];

  const openPositions = [
    { title: 'Senior Backend Engineer', team: 'Engineering', location: 'London / Remote' },
    { title: 'Product Manager - Payments', team: 'Product', location: 'London' },
    { title: 'Compliance Analyst', team: 'Legal', location: 'London' },
    { title: 'Senior Frontend Engineer', team: 'Engineering', location: 'Remote' },
    { title: 'Head of Partnerships', team: 'Business Dev', location: 'New York' },
    { title: 'DevOps Engineer', team: 'Infrastructure', location: 'London / Remote' },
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
            About Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            FX infrastructure{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              built for banks
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            We enable banks to deploy modern foreign exchange services without replacing core infrastructure. Compliance-ready, scalable, and integrated.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
                Our Mission
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
                Connecting banks, powering vendors
              </h2>
              <p className="text-gray-500 text-lg leading-relaxed mb-6">
                Founded in 2019, Offshoremonie was built to solve a problem: banks and vendors need correspondent access and settlement infrastructure, but building direct relationships takes years and costs millions.
              </p>
              <p className="text-gray-500 text-lg leading-relaxed">
                Our API connects banks and vendors to a tier-1 correspondent network. Real-time settlement, compliance, and 180+ corridors — integrated in weeks, not years.
              </p>
            </div>
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#00D9FF]/10 to-[#00B4D8]/10 rounded-3xl blur-xl" />
              <img
                src={IMAGES.team}
                alt="Offshoremonie team"
                className="relative rounded-2xl shadow-2xl w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Our Values
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              What drives us every day
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-8 rounded-2xl bg-white border border-gray-100 hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500 text-center"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mx-auto mb-6">
                  {value.icon}
                </div>
                <h3 className="text-lg font-bold text-[#0A2540] mb-3">{value.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Our Journey
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              From startup to global platform
            </h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 lg:left-1/2 top-0 bottom-0 w-0.5 bg-gray-200 lg:-translate-x-0.5" />

            <div className="space-y-8">
              {milestones.map((milestone, i) => (
                <div
                  key={milestone.year}
                  className={`relative flex items-start gap-6 ${
                    i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-8 lg:left-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] border-4 border-white shadow-md -translate-x-1/2 mt-1.5 z-10" />

                  {/* Content */}
                  <div className={`ml-16 lg:ml-0 lg:w-[calc(50%-2rem)] ${i % 2 === 0 ? 'lg:pr-8 lg:text-right' : 'lg:pl-8'}`}>
                    <span className="text-[#00D9FF] font-bold text-sm">{milestone.year}</span>
                    <h3 className="text-lg font-bold text-[#0A2540] mt-1">{milestone.title}</h3>
                    <p className="text-gray-500 text-sm mt-1">{milestone.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 lg:py-28 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Leadership
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Meet the team
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              Industry veterans from the world's leading financial and technology companies.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {TEAM_MEMBERS.map((member, i) => (
              <div
                key={member.name}
                className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={IMAGES.headshots[i]}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/60 to-transparent" />
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-bold text-[#0A2540]">{member.name}</h3>
                  <p className="text-[#00B4D8] text-sm font-medium mb-2">{member.role}</p>
                  <p className="text-gray-500 text-sm">{member.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Careers */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-block px-4 py-1.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-sm font-medium mb-4">
              Careers
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#0A2540] mb-6">
              Join our mission
            </h2>
            <p className="text-gray-500 text-lg max-w-2xl mx-auto">
              We're always looking for talented people who share our passion for transforming global finance.
            </p>
          </div>

          <div className="space-y-3">
            {openPositions.map((position) => (
              <div
                key={position.title}
                className="flex flex-col sm:flex-row sm:items-center justify-between p-5 rounded-xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-lg hover:border-[#00D9FF]/20 transition-all duration-300 cursor-pointer group"
                onClick={() => onNavigate('contact')}
              >
                <div>
                  <h3 className="font-semibold text-[#0A2540] group-hover:text-[#00B4D8] transition-colors">{position.title}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="text-gray-500 text-sm flex items-center gap-1">
                      <Briefcase className="w-3 h-3" /> {position.team}
                    </span>
                    <span className="text-gray-500 text-sm flex items-center gap-1">
                      <MapPin className="w-3 h-3" /> {position.location}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-[#00D9FF] transition-colors mt-3 sm:mt-0" />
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

export default CompanyPage;
