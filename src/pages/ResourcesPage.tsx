import React, { useState } from 'react';
import {
  ArrowRight, Search, BookOpen, Code, Shield, Building2,
  TrendingUp, Users, Filter, Clock, ChevronRight,
  FileText, Video, Download, ExternalLink, Bookmark
} from 'lucide-react';
import { IMAGES, RESOURCES, PageType } from '@/lib/constants';

interface ResourcesPageProps {
  onNavigate: (page: PageType) => void;
}

const ResourcesPage: React.FC<ResourcesPageProps> = ({ onNavigate }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [savedArticles, setSavedArticles] = useState<Set<number>>(new Set());

  const categories = ['All', 'Industry Insights', 'Education', 'Developer', 'Compliance', 'Business', 'Security'];

  const categoryIcons: Record<string, React.ReactNode> = {
    'Industry Insights': <TrendingUp className="w-4 h-4" />,
    'Education': <BookOpen className="w-4 h-4" />,
    'Developer': <Code className="w-4 h-4" />,
    'Compliance': <Shield className="w-4 h-4" />,
    'Business': <Building2 className="w-4 h-4" />,
    'Security': <Shield className="w-4 h-4" />,
  };

  const filteredResources = RESOURCES.filter((resource) => {
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      resource.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const toggleSave = (index: number) => {
    setSavedArticles((prev) => {
      const next = new Set(prev);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  const guides = [
    {
      icon: <FileText className="w-6 h-6" />,
      title: 'Getting Started Guide',
      description: 'Everything you need to set up your account and make your first transfer.',
      type: 'PDF Guide',
    },
    {
      icon: <Code className="w-6 h-6" />,
      title: 'API Documentation',
      description: 'Complete reference for our REST API, webhooks, and SDKs.',
      type: 'Developer Docs',
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Video Tutorials',
      description: 'Step-by-step video walkthroughs for common use cases.',
      type: 'Video Series',
    },
    {
      icon: <Download className="w-6 h-6" />,
      title: 'Security Whitepaper',
      description: 'Detailed overview of our security architecture and compliance.',
      type: 'Whitepaper',
    },
  ];

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-20 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
            Resources
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Technical resources{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              for banks
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-10">
            API documentation, integration guides, compliance whitepapers, and technical insights for bank integration teams.
          </p>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles, guides, and documentation..."
              className="w-full pl-14 pr-6 py-4 rounded-xl bg-white/10 border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all backdrop-blur-sm"
            />
          </div>
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {guides.map((guide) => (
              <div
                key={guide.title}
                className="group p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500 cursor-pointer"
                onClick={() => onNavigate('contact')}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mb-4 group-hover:scale-110 transition-transform">
                  {guide.icon}
                </div>
                <h3 className="font-bold text-[#0A2540] mb-1">{guide.title}</h3>
                <p className="text-gray-500 text-sm mb-3">{guide.description}</p>
                <span className="text-[#00B4D8] text-xs font-medium flex items-center gap-1">
                  {guide.type} <ExternalLink className="w-3 h-3" />
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog/Articles */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-[#0A2540] mb-2">Latest Articles</h2>
              <p className="text-gray-500">Insights and updates from the Offshoremonie team</p>
            </div>
            {savedArticles.size > 0 && (
              <div className="mt-4 md:mt-0 flex items-center gap-2 text-[#00B4D8] text-sm font-medium">
                <Bookmark className="w-4 h-4 fill-current" />
                {savedArticles.size} saved article{savedArticles.size > 1 ? 's' : ''}
              </div>
            )}
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-[#0A2540] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Results */}
          <p className="text-gray-500 text-sm mb-6">
            {filteredResources.length} article{filteredResources.length !== 1 ? 's' : ''} found
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((resource, i) => (
              <article
                key={resource.title}
                className="group bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500"
              >
                <div className="h-48 bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center text-[#00D9FF]">
                      {categoryIcons[resource.category] || <BookOpen className="w-8 h-8" />}
                    </div>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleSave(i);
                    }}
                    className={`absolute top-4 right-4 w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      savedArticles.has(i)
                        ? 'bg-[#00D9FF] text-[#0A2540]'
                        : 'bg-white/10 text-white hover:bg-white/20'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${savedArticles.has(i) ? 'fill-current' : ''}`} />
                  </button>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-[#00D9FF]/10 text-[#00B4D8] text-xs font-medium">
                      {resource.category}
                    </span>
                    <span className="text-gray-400 text-xs flex items-center gap-1">
                      <Clock className="w-3 h-3" /> {resource.readTime}
                    </span>
                  </div>
                  <h3 className="font-bold text-[#0A2540] mb-2 group-hover:text-[#00B4D8] transition-colors">
                    {resource.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{resource.excerpt}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-xs">{resource.date}</span>
                    <span className="text-[#00B4D8] text-sm font-medium flex items-center gap-1 group-hover:gap-2 transition-all">
                      Read more <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-16">
              <BookOpen className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">No articles match your search. Try different keywords or categories.</p>
            </div>
          )}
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

export default ResourcesPage;
