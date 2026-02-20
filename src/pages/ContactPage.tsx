import React, { useState } from 'react';
import {
  ArrowRight, Mail, Phone, MapPin, Clock, Send,
  MessageSquare, Building2, Users, Globe, Check,
  AlertCircle, Calendar
} from 'lucide-react';
import { PageType } from '@/lib/constants';

interface ContactPageProps {
  onNavigate: (page: PageType) => void;
}

interface FormData {
  firstName: string;
  lastName: string;
  email: string;
  company: string;
  phone: string;
  subject: string;
  message: string;
  type: string;
}

const ContactPage: React.FC<ContactPageProps> = ({ onNavigate }) => {
  const [formData, setFormData] = useState<FormData>({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phone: '',
    subject: '',
    message: '',
    type: 'demo',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: Partial<FormData> = {};
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Invalid email address';
    if (!formData.subject.trim()) newErrors.subject = 'Subject is required';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email Us',
      description: 'Our team typically responds within 2 hours.',
      detail: 'contact@sterlingprong.com',
      href: 'mailto:contact@sterlingprong.com',
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Call Us',
      description: 'Mon-Fri from 8am to 8pm GMT.',
      detail: '+234 (0) 807 739 4817',
      href: 'tel:+442079460958',
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: 'Visit Us',
      description: 'Come say hello at our London HQ.',
      detail: 'Suite G04, 1 Quality Court, Chancery Lane,London WC2A 1HR United Kingdom.',
      href: 'https://maps.google.com/?q=1+Finsbury+Avenue+London+EC2M+2PF',
    },
    {
      icon: <MessageSquare className="w-6 h-6" />,
      title: 'Send a Message',
      description: 'Use the form below for non-urgent inquiries.',
      detail: 'Scroll to form',
      href: '#contact-form',
    },
  ];

  const offices = [
    { city: 'London', country: 'United Kingdom', type: 'Global HQ', timezone: 'GMT' },
    { city: 'Lagos', country: 'Nigeria', type: 'Africa HQ', timezone: 'WAT' },
    // { city: 'Singapore', country: 'Singapore', type: 'APAC HQ', timezone: 'SGT' },
    // { city: 'Frankfurt', country: 'Germany', type: 'EU Office', timezone: 'CET' },
  ];

  if (submitted) {
    return (
      <div>
        <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] min-h-screen flex items-center justify-center">
          <div className="text-center px-4 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-8">
              <Check className="w-10 h-10 text-green-400" />
            </div>
            <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Message sent successfully!
            </h1>
            <p className="text-gray-300 text-lg max-w-lg mx-auto mb-10">
              Thank you for reaching out, {formData.firstName}. Our team will review your message and get back to you within 24 hours.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => {
                  setSubmitted(false);
                  setFormData({
                    firstName: '', lastName: '', email: '', company: '',
                    phone: '', subject: '', message: '', type: 'general',
                  });
                }}
                className="px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl transition-all"
              >
                Send Another Message
              </button>
              <button
                onClick={() => onNavigate('home')}
                className="px-8 py-4 rounded-xl border border-white/20 text-white font-semibold hover:bg-white/10 transition-all"
              >
                Back to Home
              </button>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-[#0A2540] via-[#0D2F4F] to-[#0A2540] pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 right-20 w-96 h-96 bg-[#00D9FF]/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-[#00D9FF] text-sm font-medium mb-6">
            Contact Us
          </span>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] mb-6">
            Let's discuss{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00D9FF] to-[#00B4D8]">
              partnership
            </span>
          </h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Bank partnership, vendor integration, or technical questions — our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method) => {
              const isFormLink = method.href.startsWith('#');
              return (
                <a
                  key={method.title}
                  href={method.href}
                  onClick={isFormLink ? (e) => { e.preventDefault(); document.getElementById('contact-form')?.scrollIntoView({ behavior: 'smooth' }); } : undefined}
                  {...(!isFormLink ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="p-6 rounded-2xl bg-gray-50 border border-gray-100 hover:bg-white hover:shadow-xl hover:border-[#00D9FF]/20 transition-all duration-500 cursor-pointer block"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] flex items-center justify-center text-[#00D9FF] mb-4">
                    {method.icon}
                  </div>
                  <h3 className="font-bold text-[#0A2540] mb-1">{method.title}</h3>
                  <p className="text-gray-500 text-sm mb-2">{method.description}</p>
                  <p className="text-[#00B4D8] text-sm font-medium">{method.detail}</p>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section id="contact-form" className="py-20 lg:py-28 bg-white scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-5 gap-12">
            {/* Form */}
            <div className="lg:col-span-3">
              <h2 className="text-3xl font-bold text-[#0A2540] mb-2">Send us a message</h2>
              <p className="text-gray-500 mb-8">Fill out the form below and we'll get back to you as soon as possible.</p>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Inquiry Type */}
                <div>
                  <label className="block text-sm font-medium text-[#0A2540] mb-3">Inquiry Type</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                    {[
                      { value: 'demo', label: 'Request Demo', icon: <Calendar className="w-4 h-4" /> },
                      { value: 'bank', label: 'Bank Partnership', icon: <Building2 className="w-4 h-4" /> },
                      { value: 'vendor', label: 'Vendor Integration', icon: <Globe className="w-4 h-4" /> },
                      { value: 'technical', label: 'Technical', icon: <MessageSquare className="w-4 h-4" /> },
                      { value: 'general', label: 'General', icon: <Users className="w-4 h-4" /> },
                    ].map((option) => (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => handleChange('type', option.value)}
                        className={`flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                          formData.type === option.value
                            ? 'bg-[#0A2540] text-white'
                            : 'bg-gray-50 text-gray-600 border border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        {option.icon} {option.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0A2540] mb-2">First Name *</label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) => handleChange('firstName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.firstName ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all`}
                      placeholder="John"
                    />
                    {errors.firstName && (
                      <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.firstName}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2540] mb-2">Last Name *</label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) => handleChange('lastName', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.lastName ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all`}
                      placeholder="Doe"
                    />
                    {errors.lastName && (
                      <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Email & Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-[#0A2540] mb-2">Email *</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={`w-full px-4 py-3 rounded-xl border ${errors.email ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all`}
                      placeholder="john@company.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                        <AlertCircle className="w-3 h-3" /> {errors.email}
                      </p>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-[#0A2540] mb-2">Phone</label>
                    <input
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all"
                      placeholder="+44 20 7946 0958"
                    />
                  </div>
                </div>

                {/* Company */}
                <div>
                  <label className="block text-sm font-medium text-[#0A2540] mb-2">Company</label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all"
                    placeholder="Your company name"
                  />
                </div>

                {/* Subject */}
                <div>
                  <label className="block text-sm font-medium text-[#0A2540] mb-2">Subject *</label>
                  <input
                    type="text"
                    value={formData.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.subject ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all`}
                    placeholder="How can we help?"
                  />
                  {errors.subject && (
                    <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.subject}
                    </p>
                  )}
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-[#0A2540] mb-2">Message *</label>
                  <textarea
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    rows={5}
                    className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-gray-200'} focus:outline-none focus:border-[#00D9FF] focus:ring-1 focus:ring-[#00D9FF] transition-all resize-none`}
                    placeholder="Tell us about your needs..."
                  />
                  {errors.message && (
                    <p className="mt-1 text-red-500 text-xs flex items-center gap-1">
                      <AlertCircle className="w-3 h-3" /> {errors.message}
                    </p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-gradient-to-r from-[#00D9FF] to-[#00B4D8] text-[#0A2540] font-semibold hover:shadow-xl hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-0.5 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
                >
                  {isSubmitting ? (
                    <>
                      <div className="w-5 h-5 border-2 border-[#0A2540]/30 border-t-[#0A2540] rounded-full animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message <Send className="w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-2 space-y-8">
              {/* Global Offices */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="text-xl font-bold text-[#0A2540] mb-6">Global Offices</h3>
                <div className="space-y-5">
                  {offices.map((office) => (
                    <div key={office.city} className="flex items-start gap-3">
                      <div className="w-10 h-10 rounded-lg bg-[#0A2540]/5 flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-4 h-4 text-[#0A2540]" />
                      </div>
                      <div>
                        <p className="font-semibold text-[#0A2540] text-sm">{office.city}, {office.country}</p>
                        <p className="text-gray-500 text-xs">{office.type}</p>
                        <p className="text-gray-400 text-xs flex items-center gap-1 mt-0.5">
                          <Clock className="w-3 h-3" /> {office.timezone}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Help */}
              <div className="bg-gradient-to-br from-[#0A2540] to-[#0D2F4F] rounded-2xl p-8">
                <h3 className="text-xl font-bold text-white mb-4">Need immediate help?</h3>
                <p className="text-gray-300 text-sm mb-6">
                  Check our help center for instant answers to common questions.
                </p>
                <button
                  onClick={() => onNavigate('resources')}
                  className="w-full py-3 rounded-xl bg-white/10 text-white font-medium hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                >
                  Visit Help Center <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Enterprise */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-100">
                <h3 className="text-xl font-bold text-[#0A2540] mb-4">Enterprise inquiries?</h3>
                <p className="text-gray-500 text-sm mb-6">
                  For enterprise solutions, custom pricing, or partnership opportunities, our sales team is ready.
                </p>
                <button
                  onClick={() => onNavigate('enterprise')}
                  className="w-full py-3 rounded-xl border-2 border-[#0A2540] text-[#0A2540] font-medium hover:bg-[#0A2540] hover:text-white transition-all flex items-center justify-center gap-2"
                >
                  Enterprise Solutions <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactPage;
