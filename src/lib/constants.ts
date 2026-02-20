// Image constants
export const IMAGES = {
  hero: 'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576707160_60358591.png',
  dashboard: 'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576786076_bbadc5ba.jpg',
  enterprise: 'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576903182_f4e34d65.png',
  team: 'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576855562_1c471f1a.png',
  business: [
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576729461_5cff1984.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576734745_5eaa0cfd.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576734334_00fb05b2.png',
  ],
  security: [
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576758987_696006b4.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576760588_d0e74f72.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576763118_909b70ec.png',
  ],
  banks: [
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576801213_43654b51.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576812587_47e754fd.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576823747_914b7b1e.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576807379_ffb53594.jpg',
  ],
  headshots: [
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576919345_e92a32c3.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576920579_a8eed124.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576926915_afc23f68.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576929923_83a5e643.png',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576926163_f827fb74.jpg',
    'https://d64gsuwffb70l.cloudfront.net/69981d0659a25216d3ac62d2_1771576923506_f53a0ba4.jpg',
  ],
};

// Navigation items - per blueprint: Product, Solutions, Security, Company, Resources, Contact
export const NAV_ITEMS = [
  { label: 'Product', page: 'product' },
  { label: 'Solutions', page: 'enterprise' },
  { label: 'Security', page: 'security' },
  { label: 'Company', page: 'company' },
  { label: 'Resources', page: 'resources' },
  { label: 'Contact', page: 'contact' },
] as const;

export type PageType = typeof NAV_ITEMS[number]['page'];

// Stats - B2B: banks and vendors
export const STATS = [
  { label: 'Banks Connected', value: 16, suffix: '+', prefix: '' },
  { label: 'Payment Corridors', value: 180, suffix: '+', prefix: '' },
  { label: 'Transactions Processed', value: 2500000, suffix: '+', prefix: '$' },
  { label: 'Uptime Guarantee', value: 99.9, suffix: '%', prefix: '' },
];

// Capability cards - per blueprint: Multi-Currency Wallets, Real-Time FX Execution, Bank Infrastructure Deployment, Compliance-Ready Operations
export const FEATURES = [
  {
    title: 'Multi-Currency Wallets',
    description: 'Enable customers to hold, buy, and sell foreign currencies directly within your banking ecosystem. Integrated and scalable.',
    icon: 'wallet',
  },
  {
    title: 'Real-Time FX Execution',
    description: 'Bank-grade execution with transparent pricing. Liquidity-enabled infrastructure for seamless cross-border transactions.',
    icon: 'globe',
  },
  {
    title: 'Bank Infrastructure Deployment',
    description: 'Deploy modern FX services without replacing core systems. Enterprise-ready integration with full operational oversight.',
    icon: 'code',
  },
  {
    title: 'Compliance-Ready Operations',
    description: 'Built-in AML, KYC, and regulatory reporting. Maintain full control and compliance across all jurisdictions.',
    icon: 'shield',
  },
];

// Testimonials - from bank/vendor executives
export const TESTIMONIALS = [
  {
    name: 'Sarah Chen',
    role: 'Head of Payments, Regional Bank Asia',
    quote: 'Offshoremonie gave us correspondent banking reach we could never build alone. Integration took three weeks.',
    rating: 5,
  },
  {
    name: 'Michael Okonkwo',
    role: 'Director of Treasury, Pan-African Bank',
    quote: 'Their settlement infrastructure reduced our nostro requirements by 40%. A game-changer for our liquidity management.',
    rating: 5,
  },
  {
    name: 'Elena Rodriguez',
    role: 'CTO, Fintech Vendor',
    quote: 'We white-label their API for our clients. The documentation and sandbox made integration straightforward.',
    rating: 5,
  },
  {
    name: 'James Liu',
    role: 'VP Operations, Commercial Bank',
    quote: 'The compliance suite and AML screening integrate with our existing systems. No regulatory surprises.',
    rating: 5,
  },
  {
    name: 'Aisha Patel',
    role: 'Head of Partnerships, Payment Processor',
    quote: 'As a vendor, Offshoremonie is our preferred banking infrastructure partner. Reliable, transparent, and scalable.',
    rating: 5,
  },
  {
    name: 'David Müller',
    role: 'Chief Digital Officer, European Bank',
    quote: 'We needed cross-border capability fast. Offshoremonie delivered. Our clients now send to 180+ countries.',
    rating: 5,
  },
];

// FAQ - B2B: banks and vendors
export const FAQ_ITEMS = [
  {
    question: 'How does Offshoremonie work with banks?',
    answer: 'We provide the infrastructure layer between banks. Banks and vendors integrate via our API to access correspondent banking, settlement, and compliance services. We connect you to our network without building direct relationships.',
  },
  {
    question: 'What currencies and corridors do you support?',
    answer: 'We support 40+ currencies and 180+ payment corridors. Access is via our correspondent banking network. Specific corridors depend on your bank or vendor agreement.',
  },
  {
    question: 'Is Offshoremonie regulated?',
    answer: 'Yes. We are licensed and regulated in multiple jurisdictions. We maintain AML/KYC compliance and hold necessary money transmission licenses. All funds are held in segregated accounts with tier-1 banking partners.',
  },
  {
    question: 'How long does integration take?',
    answer: 'Typical integration is 3–8 weeks depending on your systems and compliance requirements. We provide sandbox environments, documentation, and technical support throughout.',
  },
  {
    question: 'How does Offshoremonie ensure security?',
    answer: 'We employ bank-grade 256-bit AES encryption, SOC 2 Type II, PCI DSS Level 1, and ISO 27001. All data and funds are protected with enterprise-grade controls.',
  },
  {
    question: 'Can we white-label your platform?',
    answer: 'Yes. We offer white-label options for vendors and payment processors. Your branding, your compliance, our infrastructure. Contact us for details.',
  },
  {
    question: 'What are the pricing and volume requirements?',
    answer: 'Pricing is custom based on volume, corridors, and services. We work with banks and vendors of all sizes. Contact our partnership team for a proposal.',
  },
  {
    question: 'Do you support on-premise deployment?',
    answer: 'Yes. Enterprise partners can deploy within their own infrastructure for maximum control and compliance. Contact sales for deployment options.',
  },
];

// Products/Pricing - B2B: banks and vendors only
export const PRICING_TIERS = [
  {
    name: 'Bank Integration',
    price: 'Custom',
    description: 'For banks seeking correspondent banking and settlement access',
    features: [
      'API access to 180+ corridors',
      'Correspondent banking network',
      'Real-time settlement',
      'AML compliance suite',
      'Technical support',
      'Sandbox environment',
    ],
    cta: 'Discuss Partnership',
    highlighted: true,
  },
  {
    name: 'Vendor Integration',
    price: 'Custom',
    period: '',
    description: 'For payment processors and fintech vendors',
    features: [
      'White-label API access',
      'Multi-currency settlement',
      'Webhook notifications',
      'SDKs and documentation',
      'Dedicated support',
      'Compliance reporting',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    description: 'For large institutions with custom requirements',
    features: [
      'Custom API limits',
      'On-premise deployment',
      'Custom SLA guarantees',
      'Dedicated account manager',
      'Custom integrations',
      'Regulatory reporting',
    ],
    cta: 'Contact Sales',
    highlighted: false,
  },
];

// How It Works Steps - per blueprint: Integration → Testing → Pilot → Launch → Scale
export const HOW_IT_WORKS_STEPS = [
  { step: 1, title: 'Integration', description: 'Connect your core banking systems via our API. Provision access and configure endpoints.' },
  { step: 2, title: 'Testing', description: 'Validate in sandbox with full compliance checks. Our technical team supports certification.' },
  { step: 3, title: 'Pilot', description: 'Limited rollout with selected corridors. Monitor settlement and operational readiness.' },
  { step: 4, title: 'Launch', description: 'Full production deployment. We support go-live and ensure SLA compliance from day one.' },
  { step: 5, title: 'Scale', description: 'Expand corridors and volume. Dedicated account management and 24/7 support.' },
];

// Partner Banks
export const PARTNER_BANKS = [
  { name: 'JPMorgan Chase', region: 'North America', type: 'Commercial' },
  { name: 'HSBC Holdings', region: 'Europe', type: 'Commercial' },
  { name: 'Barclays', region: 'Europe', type: 'Investment' },
  { name: 'Standard Chartered', region: 'Asia Pacific', type: 'Commercial' },
  { name: 'Deutsche Bank', region: 'Europe', type: 'Investment' },
  { name: 'Bank of Singapore', region: 'Asia Pacific', type: 'Private' },
  { name: 'Citibank', region: 'North America', type: 'Commercial' },
  { name: 'UBS Group', region: 'Europe', type: 'Private' },
  { name: 'ANZ Banking', region: 'Asia Pacific', type: 'Commercial' },
  { name: 'Royal Bank of Canada', region: 'North America', type: 'Commercial' },
  { name: 'BNP Paribas', region: 'Europe', type: 'Investment' },
  { name: 'Mizuho Financial', region: 'Asia Pacific', type: 'Commercial' },
  { name: 'Santander Group', region: 'Europe', type: 'Commercial' },
  { name: 'National Australia Bank', region: 'Asia Pacific', type: 'Commercial' },
  { name: 'Wells Fargo', region: 'North America', type: 'Commercial' },
  { name: 'Credit Suisse', region: 'Europe', type: 'Private' },
];

// Team Members
export const TEAM_MEMBERS = [
  { name: 'Alexander Whitfield', role: 'Chief Executive Officer', bio: 'Former VP at Goldman Sachs with 20+ years in global finance.' },
  { name: 'Priya Sharma', role: 'Chief Technology Officer', bio: 'Ex-Google engineer specializing in distributed financial systems.' },
  { name: 'Marcus Johnson', role: 'Chief Financial Officer', bio: 'Chartered accountant with deep expertise in cross-border regulations.' },
  { name: 'Yuki Tanaka', role: 'VP of Engineering', bio: 'Built payment infrastructure at Stripe and Square.' },
  { name: 'Amara Osei', role: 'Head of Compliance', bio: 'Former regulator with expertise in AML/KYC frameworks globally.' },
  { name: 'Robert Chen', role: 'VP of Business Development', bio: 'Scaled partnerships at PayPal across 50+ markets.' },
];

// Resources/Blog - B2B: banks and vendors
export const RESOURCES = [
  {
    title: 'Correspondent Banking in 2026: Trends and Infrastructure',
    category: 'Industry Insights',
    date: 'Feb 15, 2026',
    excerpt: 'How real-time settlement networks and API-first infrastructure are reshaping correspondent banking relationships.',
    readTime: '8 min read',
  },
  {
    title: 'API Integration Guide for Banks',
    category: 'Technical',
    date: 'Feb 10, 2026',
    excerpt: 'Technical guide to integrating with Offshoremonie: authentication, webhooks, idempotency, and error handling.',
    readTime: '12 min read',
  },
  {
    title: 'Compliance in Multi-Jurisdictional Banking',
    category: 'Compliance',
    date: 'Feb 5, 2026',
    excerpt: 'AML, KYC, and regulatory reporting across jurisdictions. How we support bank and vendor compliance.',
    readTime: '10 min read',
  },
  {
    title: 'Settlement Infrastructure: Reducing Nostro Requirements',
    category: 'Treasury',
    date: 'Jan 28, 2026',
    excerpt: 'How real-time settlement can reduce correspondent account balances and improve liquidity management.',
    readTime: '8 min read',
  },
  {
    title: 'White-Label Banking Infrastructure for Vendors',
    category: 'Partnership',
    date: 'Jan 20, 2026',
    excerpt: 'How payment processors and fintech vendors can white-label our API for their clients.',
    readTime: '6 min read',
  },
  {
    title: 'Security and Certification for Banking APIs',
    category: 'Security',
    date: 'Jan 15, 2026',
    excerpt: 'SOC 2, PCI DSS, and ISO 27001. Our security posture and what we require from partners.',
    readTime: '9 min read',
  },
];

// Security certifications
export const SECURITY_CERTS = [
  { name: 'SOC 2 Type II', description: 'Annual audit of security, availability, and confidentiality controls.' },
  { name: 'PCI DSS Level 1', description: 'Highest level of payment card industry data security compliance.' },
  { name: 'ISO 27001', description: 'International standard for information security management systems.' },
  { name: 'GDPR Compliant', description: 'Full compliance with EU General Data Protection Regulation.' },
  { name: 'AML/KYC', description: 'Robust anti-money laundering and know-your-customer procedures.' },
  { name: '256-bit AES Encryption', description: 'Military-grade encryption for all data at rest and in transit.' },
];
