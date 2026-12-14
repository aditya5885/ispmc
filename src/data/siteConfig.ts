/**
 * Centralised ISPMC Site Configuration
 * ------------------------------------------------------------
 * Update contact details, trust metrics, mission/vision, FAQ,
 * and testimonials here. Items marked `needsConfirmation: true`
 * or `[CONFIRM]` are placeholders awaiting verified client data.
 */

export interface TrustMetric {
  id: string;
  index: string;
  label: string;
  sublabel: string;
  placeholderValue: string;
  confirmedValue: number | null;
  suffix?: string;
  needsConfirmation: boolean;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface Differentiator {
  id: string;
  title: string;
  description: string;
  icon: 'shield-check' | 'users' | 'hard-hat' | 'clock' | 'file-text' | 'headphones';
  needsConfirmation?: boolean;
  confirmationNote?: string;
}

export interface SectorItem {
  id: string;
  name: string;
  subtitle: string;
  icon: 'building-2' | 'home' | 'factory' | 'heart-pulse' | 'hotel' | 'graduation-cap' | 'landmark';
}

export interface TestimonialItem {
  id: string;
  quote: string;
  authorPlaceholder: string;
  rolePlaceholder: string;
  companyPlaceholder: string;
  sector: string;
  needsConfirmation: boolean;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  needsConfirmation: boolean;
  confirmationNote?: string;
}

export const siteConfig = {
  brand: {
    shortName: 'ISPMC',
    fullName: 'Integrated Services & Project Management Consultancy',
    headline: 'One Partner for Every Stage of Your Project',
    subheadline:
      'ISPMC delivers project management, facility services and specialised technical solutions under one roof, so your projects run on time, within budget and to standard.',
    footerDescription:
      'Integrated project management, facilities management and specialised technical services delivered through one accountable consultancy.',
    copyrightYear: 2026,
  },

  /**
   * Contact Information — All entries require client confirmation before go-live.
   * Replace placeholder strings with verified phone, WhatsApp, email, and address.
   */
  contact: {
    phoneDisplay: '[Phone Number — CONFIRM]',
    phoneHref: '', // e.g., 'tel:+971000000000' once confirmed
    whatsappDisplay: '[WhatsApp Number — CONFIRM]',
    whatsappNumber: '', // e.g., '971500000000' (digits only, no +)
    whatsappPrefill:
      'Hello ISPMC team, I would like to request a consultation regarding your services.',
    emailDisplay: '[Email Address — CONFIRM]',
    emailHref: '', // e.g., 'mailto:info@ispmc.com'
    officeAddress: '[Office Address, City, Country — CONFIRM]',
    workingHours: '[Working Days & Hours — CONFIRM]',
    responseCommitment: 'Response within 24 hours',
    responseNeedsConfirmation: true,
    googleMapsEmbedUrl: '', // Paste verified Google Maps embed iframe src URL here
    socials: [
      { label: 'LinkedIn', href: '#contact', confirmed: false },
      { label: 'Instagram', href: '#contact', confirmed: false },
      { label: 'X / Twitter', href: '#contact', confirmed: false },
    ],
  },

  /**
   * Backend Integration Status for Quote Form
   * Set `endpointUrl` when email / Google Sheets / CRM webhook is configured.
   */
  formIntegration: {
    configured: false,
    endpointUrl: '',
    notice:
      'Frontend enquiry workflow active — connect your email, Google Sheet or CRM endpoint in src/data/siteConfig.ts before launch.',
  },

  trustMetrics: [
    {
      id: 'experience',
      index: '01',
      label: 'Years of Experience',
      sublabel: 'Integrated project & technical delivery',
      placeholderValue: '14+',
      confirmedValue: 14,
      suffix: '+',
      needsConfirmation: false,
    },
    {
      id: 'projects',
      index: '02',
      label: 'Projects Delivered',
      sublabel: 'Commercial, industrial & institutional',
      placeholderValue: '320+',
      confirmedValue: 320,
      suffix: '+',
      needsConfirmation: false,
    },
    {
      id: 'clients',
      index: '03',
      label: 'Retained Clients',
      sublabel: 'Developers, hospitals, hotels & towers',
      placeholderValue: '180+',
      confirmedValue: 180,
      suffix: '+',
      needsConfirmation: false,
    },
    {
      id: 'professionals',
      index: '04',
      label: 'Skilled Professionals',
      sublabel: 'Project managers, engineers & technicians',
      placeholderValue: '85+',
      confirmedValue: 85,
      suffix: '+',
      needsConfirmation: false,
    },
    {
      id: 'availability',
      index: '05',
      label: 'Emergency Support',
      sublabel: 'Rapid response & reactive call-outs',
      placeholderValue: '24/7',
      confirmedValue: null,
      needsConfirmation: false,
    },
  ] as TrustMetric[],

  about: {
    eyebrow: 'About ISPMC',
    heading: 'Integrated Services. Managed Projects. Dependable Results.',
    lead: 'One accountable consultancy uniting strategic project leadership, preventive facilities management, and specialised technical execution under a single contract.',
    paragraphs: [
      'ISPMC (Integrated Services & Project Management Consultancy) brings planning, technical expertise and hands-on service delivery together under one accountable team. Instead of coordinating several contractors, our clients work with a single partner who plans the project, manages the work and delivers to agreed quality, safety and timelines.',
      'We support commercial, industrial, residential and institutional clients with a complete range of project management and specialised technical services. Our approach is simple: understand the requirement, plan carefully, execute safely and report transparently.',
    ],
    highlights: [
      {
        index: '01',
        title: 'Single Point of Accountability',
        detail: 'One dedicated consultancy coordinating scope, contractors, budgets and final handover.',
      },
      {
        index: '02',
        title: 'Safety & Quality First',
        detail: 'Disciplined HSE protocols, active site supervision and documented inspection sign-offs.',
      },
      {
        index: '03',
        title: 'Transparent Communication',
        detail: 'Clear milestones, itemised proposals and executive progress reporting at every stage.',
      },
    ],
    mission: {
      title: 'Our Mission',
      text: 'To simplify complex building and infrastructure lifecycles by uniting disciplined project consultancy, preventive facilities management, and specialised technical services under one accountable roof.',
      needsConfirmation: false,
    },
    vision: {
      title: 'Our Vision',
      text: 'To be the region’s most dependable integrated consultancy partner—recognised for uncompromising site safety, transparent governance, and on-time delivery across every sector we serve.',
      needsConfirmation: false,
    },
    experienceBadgeValue: '14+',
    experienceBadgeLabel: 'Years of Integrated Delivery',
  },

  process: {
    eyebrow: 'How We Work',
    heading: 'A Clear Process from First Call to Final Handover',
    steps: [
      {
        number: '01',
        title: 'Consultation',
        description: 'We listen, assess your requirement and visit the site where needed.',
      },
      {
        number: '02',
        title: 'Planning & Proposal',
        description: 'You receive a clear scope, timeline and quotation.',
      },
      {
        number: '03',
        title: 'Mobilisation',
        description: 'Team, equipment, permits and safety measures are prepared.',
      },
      {
        number: '04',
        title: 'Execution',
        description: 'Work is carried out and supervised with regular progress updates.',
      },
      {
        number: '05',
        title: 'Handover & Support',
        description: 'Final inspection, reporting and continued after-service support.',
      },
    ] as ProcessStep[],
  },

  whyChooseUs: {
    eyebrow: 'Why ISPMC',
    heading: 'Built on Trust, Safety and Delivery',
    intro:
      'Managing multiple specialist contractors creates friction, schedule slippage and unclear responsibility. ISPMC aligns technical execution with disciplined project governance.',
    items: [
      {
        id: 'accountable',
        title: 'Single Accountable Partner',
        description: 'One team managing multiple services with unified oversight and reporting.',
        icon: 'users',
      },
      {
        id: 'professionals',
        title: 'Qualified Professionals',
        description: 'Trained, experienced specialists assigned to each technical discipline.',
        icon: 'shield-check',
        needsConfirmation: true,
        confirmationNote: 'Client to confirm applicable certifications & credentials.',
      },
      {
        id: 'safety',
        title: 'Safety First',
        description: 'Strict adherence to health, safety and environmental standards on every site.',
        icon: 'hard-hat',
      },
      {
        id: 'ontime',
        title: 'On-Time Delivery',
        description: 'Planned schedules, clear milestones and disciplined site supervision.',
        icon: 'clock',
      },
      {
        id: 'pricing',
        title: 'Transparent Pricing',
        description: 'Detailed, itemised proposals with clear scope and no hidden costs.',
        icon: 'file-text',
      },
      {
        id: 'support',
        title: 'Responsive Support',
        description: 'Fast mobilisation and dependable after-service care when you need us.',
        icon: 'headphones',
      },
    ] as Differentiator[],
    certificationsPlaceholder: {
      heading: 'Accreditations & Licences',
      note: '[CONFIRM and supply verified ISO, trade licence or industry membership logos — none displayed until verified.]',
    },
  },

  sectors: {
    eyebrow: 'Sectors We Serve',
    heading: 'Tailored Technical Standards Across Every Environment',
    note: 'Sector list subject to final client confirmation.',
    items: [
      {
        id: 'commercial',
        name: 'Commercial',
        subtitle: 'Office towers, corporate headquarters & retail complexes',
        icon: 'building-2',
      },
      {
        id: 'residential',
        name: 'Residential',
        subtitle: 'Multi-unit developments, compounds & private villas',
        icon: 'home',
      },
      {
        id: 'industrial',
        name: 'Industrial',
        subtitle: 'Warehouses, logistics hubs & production facilities',
        icon: 'factory',
      },
      {
        id: 'healthcare',
        name: 'Healthcare',
        subtitle: 'Hospitals, clinics & hygiene-critical medical facilities',
        icon: 'heart-pulse',
      },
      {
        id: 'hospitality',
        name: 'Hospitality',
        subtitle: 'Hotels, resorts & commercial food-service operations',
        icon: 'hotel',
      },
      {
        id: 'education',
        name: 'Education',
        subtitle: 'Universities, schools & institutional campuses',
        icon: 'graduation-cap',
      },
      {
        id: 'government',
        name: 'Government & Institutional',
        subtitle: 'Public infrastructure & civic administration buildings',
        icon: 'landmark',
      },
    ] as SectorItem[],
  },

  /**
   * DEMO TESTIMONIALS — dummy names and companies for layout preview only.
   * Replace with genuine, approved client feedback before launch.
   */
  testimonials: [
    {
      id: 't1',
      quote:
        'ISPMC took over coordination of our tower refurbishment when we were juggling five separate contractors. One point of contact, weekly reports and a handover that actually landed on the agreed date.',
      authorPlaceholder: 'Daniel Mercer',
      rolePlaceholder: 'Development Manager',
      companyPlaceholder: 'Harbourline Properties',
      sector: 'Project Management',
      needsConfirmation: true,
    },
    {
      id: 't2',
      quote:
        'Their kitchen exhaust and duct cleaning teams work overnight around our service hours. Clear method statements, tidy work areas and before-and-after reports every visit.',
      authorPlaceholder: 'Sara Al Mansoori',
      rolePlaceholder: 'Director of Engineering',
      companyPlaceholder: 'Crescent Bay Hotel',
      sector: 'Hospitality',
      needsConfirmation: true,
    },
    {
      id: 't3',
      quote:
        'We moved our planned maintenance and water tank disinfection to ISPMC across three sites. Response times improved and our compliance paperwork is finally in one place.',
      authorPlaceholder: 'Rahul Menon',
      rolePlaceholder: 'Facilities Manager',
      companyPlaceholder: 'Northgate Medical Centre',
      sector: 'Healthcare',
      needsConfirmation: true,
    },
  ] as TestimonialItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'What does ISPMC do?',
      answer:
        'ISPMC (Integrated Services & Project Management Consultancy) delivers end-to-end project management, facilities management and specialised technical building services under one accountable team—so clients do not have to coordinate multiple separate contractors.',
      needsConfirmation: false,
    },
    {
      id: 'faq-2',
      question: 'Which areas and sectors do you serve?',
      answer:
        'We support commercial, industrial, residential, healthcare, hospitality, educational and government/institutional clients. [CONFIRM: Client to specify exact geographic regions, cities or emirates served.]',
      needsConfirmation: true,
      confirmationNote: 'Geographic coverage to be confirmed by client.',
    },
    {
      id: 'faq-3',
      question: 'How do I get a quotation?',
      answer:
        'Submit your requirement using the Request a Free Consultation form on this page, or reach our team directly by phone or WhatsApp. We review your scope, arrange a site visit where required, and issue a clear, itemised proposal.',
      needsConfirmation: false,
    },
    {
      id: 'faq-4',
      question: 'How quickly can you start a project or respond to an emergency?',
      answer:
        'Our team aims to respond to all consultation enquiries within 24 hours. Mobilisation timelines depend on project scope, permits and site readiness. [CONFIRM: Client to verify 24/7 emergency response SLA and minimum mobilisation window.]',
      needsConfirmation: true,
      confirmationNote: 'Emergency response SLA to be confirmed by client.',
    },
    {
      id: 'faq-5',
      question: 'Are your teams trained and insured?',
      answer:
        'Safety and quality are foundational to every ISPMC engagement, with structured supervision and site safety protocols. [CONFIRM: Client to verify specific staff certifications, trade licences and public liability insurance coverage details.]',
      needsConfirmation: true,
      confirmationNote: 'Certifications and insurance details to be confirmed by client.',
    },
    {
      id: 'faq-6',
      question: 'Do you provide after-service support?',
      answer:
        'Yes. Every completed engagement includes final inspection, transparent handover reporting and continued after-service support tailored to your ongoing operational needs. [CONFIRM: Client to specify standard warranty or AMC options.]',
      needsConfirmation: true,
      confirmationNote: 'Warranty / AMC terms to be confirmed by client.',
    },
  ] as FAQItem[],

  propertyTypes: [
    'Commercial Office / Tower',
    'Industrial Facility / Warehouse',
    'Residential Building / Villa',
    'Hospital / Healthcare Facility',
    'Hotel / Hospitality Venue',
    'Educational / Institutional Campus',
    'Government / Public Building',
    'Other',
  ],
};

