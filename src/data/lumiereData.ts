export type RoutePath =
  | '/'
  | '/about'
  | '/services'
  | `/services/${string}`
  | '/industries'
  | '/consultation';

export interface CredentialItem {
  number: string;
  label: string;
}

export interface ServiceCategory {
  slug: string;
  number: string;
  title: string;
  tagline: string;
  summary: string;
  overview: string;
  icon: string;
  isTechnology?: boolean;
  capabilities: string[];
  deliverables: string[];
  serviceSlugs: string[];
}

export interface ServiceItem {
  id: string;
  categorySlug: string;
  categoryTitle: string;
  number: string;
  title: string;
  description: string;
  icon: string;
  details: string;
  scopePoints: string[];
  isTechnology?: boolean;
}

export interface PillarItem {
  title: string;
  subtitle: string;
  description: string;
}

export interface StrengthItem {
  number: string;
  title: string;
  description: string;
}

export interface IndustryItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  focusAreas: string[];
  recommendedServices: string[];
}

export const HERO_CREDENTIALS: CredentialItem[] = [
  { number: '01', label: 'Established in 2009' },
  { number: '02', label: 'Chennai, India' },
  { number: '03', label: 'Lumiere Security & Detective Services' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    slug: 'security-services',
    number: '01',
    title: 'Security Services',
    tagline: 'Manned Guarding, Risk Mitigation & Operational Readiness',
    summary:
      'Disciplined on-site protection, structured risk management, emergency planning and certified security training for organizations.',
    overview:
      'Lumiere Security & Detective Services provides trained, vetted security personnel and structured operational frameworks designed to safeguard premises, personnel and assets around the clock.',
    icon: '/icons/manned-security.svg',
    capabilities: [
      'On-site manned guarding and controlled perimeter patrols',
      'Site risk management, vulnerability review and protective planning',
      'Emergency planning, communication protocols and incident response',
      'Training Academy programmes in security protocols and safety awareness',
    ],
    deliverables: [
      'Vetted, uniformed security officers trained for site-specific duties',
      '24/7 operational support and supervisory oversight',
      'Documented compliance and quality assurance standards',
    ],
    serviceSlugs: ['manned-security', 'risk-management', 'emergency-planning', 'security-training'],
  },
  {
    slug: 'detective-services',
    number: '02',
    title: 'Detective Services',
    tagline: 'Covert Intelligence & Corporate Investigations',
    summary:
      'Discreet, high-integrity investigative solutions — from corporate due diligence and fraud detection to covert surveillance and background verification.',
    overview:
      'Our detective division delivers discreet, high-integrity investigative enquiries empowering clients with actionable intelligence, verified documentation and legal-grade evidence.',
    icon: '/icons/detective-services.svg',
    capabilities: [
      'Discreet enquiries and fact-finding for sensitive concerns',
      'Corporate investigations, due diligence and background verification',
      'Fraud detection and review of suspected irregular activity',
      'Lawful covert surveillance and verified evidence documentation',
    ],
    deliverables: [
      'Confidential fact-finding led by experienced investigators',
      'Structured investigative documentation and evidence reports',
      'Ethical practices aligned with regulatory requirements',
    ],
    serviceSlugs: [
      'detective-services',
      'corporate-investigations',
      'fraud-detection',
      'surveillance',
    ],
  },
  {
    slug: 'executive-protection',
    number: '03',
    title: 'Executive Protection',
    tagline: 'Elite VIP Security & Close Protection',
    summary:
      'Discreet, intelligence-led executive protection for C-suite leaders, diplomats and high-profile individuals.',
    overview:
      'Lumiere Security delivers discreet, intelligence-led close protection ensuring safety, privacy and freedom of movement at the highest standard for corporate leadership and visiting dignitaries.',
    icon: '/icons/executive-protection.svg',
    capabilities: [
      'Personal close protection for C-suite executives and principals',
      'Advance route assessment, venue reconnaissance and travel coordination',
      'Discreet low-profile or formal protective detail options',
      'Coordinated rapid-response escalation support',
    ],
    deliverables: [
      'Trained close protection specialists operating with precision',
      'Intelligence-driven protective planning tailored to schedules',
      'Seamless coordination with corporate security teams',
    ],
    serviceSlugs: ['executive-protection'],
  },
  {
    slug: 'security-technology',
    number: '04',
    title: 'Security Technology',
    tagline: 'Intelligence-Driven Protection Systems',
    summary:
      'AI-powered surveillance, biometric & smart credential access control and 24/7 centralised remote monitoring.',
    overview:
      'LSDS integrates modern security technology with human vigilance — combining AI-assisted camera monitoring, strict access audit trails and continuous command centre oversight across client sites.',
    icon: '/icons/ai-surveillance.svg',
    isTechnology: true,
    capabilities: [
      'AI Surveillance with real-time threat detection and alert review',
      'Biometric and smart credential Access Control with full audit trails',
      '24/7 Remote Monitoring from centralised command centres',
      'Rapid-response coordination connecting electronic alerts to ground teams',
    ],
    deliverables: [
      'Continuous perimeter and facility monitoring oversight',
      'Restricted access enforcement for staff, visitors and sensitive zones',
      'Faster alert verification and coordinated incident escalation',
    ],
    serviceSlugs: ['ai-surveillance', 'access-control', 'remote-monitoring'],
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'detective-services',
    categorySlug: 'detective-services',
    categoryTitle: 'Detective Services',
    number: '01',
    title: 'Detective Services',
    description: 'Discreet enquiries and fact-finding.',
    icon: '/icons/detective-services.svg',
    details:
      'Discreet, high-integrity investigative enquiries delivering actionable intelligence and legal-grade documentation.',
    scopePoints: [
      'Confidential fact-finding and field verification',
      'Structured intelligence reporting for decision-makers',
      'Ethical, lawful investigative methodology',
    ],
  },
  {
    id: 'corporate-investigations',
    categorySlug: 'detective-services',
    categoryTitle: 'Detective Services',
    number: '02',
    title: 'Corporate Investigations',
    description: 'Fact-finding for workplace and business concerns.',
    icon: '/icons/corporate-investigations.svg',
    details:
      'Corporate due diligence, background verification, and confidential internal workplace fact-finding.',
    scopePoints: [
      'Corporate due diligence and vendor verification',
      'Employee background screening and credential checks',
      'Internal workplace incident and policy enquiries',
    ],
  },
  {
    id: 'fraud-detection',
    categorySlug: 'detective-services',
    categoryTitle: 'Detective Services',
    number: '03',
    title: 'Fraud Detection',
    description: 'Review of suspected fraud and irregular activity.',
    icon: '/icons/fraud-detection.svg',
    details:
      'Structured review of suspected financial irregularities, asset leakage, and compliance breaches.',
    scopePoints: [
      'Identification of irregular operational or financial patterns',
      'Evidence preservation and factual documentation',
      'Preventive recommendations to close control gaps',
    ],
  },
  {
    id: 'surveillance',
    categorySlug: 'detective-services',
    categoryTitle: 'Detective Services',
    number: '04',
    title: 'Surveillance',
    description: 'Observation and documentation for investigative enquiries.',
    icon: '/icons/surveillance.svg',
    details:
      'Lawful covert observation and verified evidence documentation supporting sensitive enquiries.',
    scopePoints: [
      'Discreet field observation by trained specialists',
      'Time-stamped factual documentation and activity logs',
      'Strict confidentiality and chain-of-custody discipline',
    ],
  },
  {
    id: 'executive-protection',
    categorySlug: 'executive-protection',
    categoryTitle: 'Executive Protection',
    number: '05',
    title: 'Executive Protection',
    description: 'Personal security and protective planning for executives.',
    icon: '/icons/executive-protection.svg',
    details:
      'Discreet, intelligence-led close protection for C-suite leaders, diplomats, and high-profile principals.',
    scopePoints: [
      'Close protection officers vetted for professionalism and discretion',
      'Itinerary risk review, route planning and venue checks',
      '24/7 rapid escalation and coordination support',
    ],
  },
  {
    id: 'manned-security',
    categorySlug: 'security-services',
    categoryTitle: 'Security Services',
    number: '06',
    title: 'Manned Security',
    description: 'On-site guarding and patrols.',
    icon: '/icons/manned-security.svg',
    details:
      'Vetted, uniformed security officers delivering disciplined guarding, patrols, and perimeter protection.',
    scopePoints: [
      'Gatehouse, reception and perimeter guarding operations',
      'Scheduled site patrols and shift-handover logging',
      'Uniformed personnel trained in safety and client service',
    ],
  },
  {
    id: 'access-control',
    categorySlug: 'security-technology',
    categoryTitle: 'Security Technology',
    number: '07',
    title: 'Access Control',
    description: 'Entry management for staff, visitors and restricted areas.',
    icon: '/icons/access-control.svg',
    isTechnology: true,
    details:
      'Biometric, smart credential, and staffed reception entry control with complete audit trails.',
    scopePoints: [
      'Biometric and smart card entry restriction for sensitive zones',
      'Structured visitor verification and badge management',
      'Complete entry/exit audit trails for compliance review',
    ],
  },
  {
    id: 'ai-surveillance',
    categorySlug: 'security-technology',
    categoryTitle: 'Security Technology',
    number: '08',
    title: 'AI Surveillance',
    description: 'AI-assisted monitoring and alert review.',
    icon: '/icons/ai-surveillance.svg',
    isTechnology: true,
    details:
      'AI-powered camera analytics delivering real-time threat detection and intelligent perimeter monitoring.',
    scopePoints: [
      'Real-time perimeter intrusion and anomaly detection',
      'AI-assisted alert triage reducing blind spots',
      'Seamless integration with on-site response protocols',
    ],
  },
  {
    id: 'remote-monitoring',
    categorySlug: 'security-technology',
    categoryTitle: 'Security Technology',
    number: '09',
    title: 'Remote Monitoring',
    description: 'Off-site monitoring and alert review.',
    icon: '/icons/remote-monitoring.svg',
    isTechnology: true,
    details:
      '24/7 centralised command centre oversight across client campuses, facilities, and rapid-response units.',
    scopePoints: [
      'Round-the-clock centralised command centre supervision',
      'Multi-site live camera and alarm monitoring',
      'Immediate escalation to local teams and emergency contacts',
    ],
  },
  {
    id: 'risk-management',
    categorySlug: 'security-services',
    categoryTitle: 'Security Services',
    number: '10',
    title: 'Risk Management',
    description: 'Identify security risks and prioritise protective measures.',
    icon: '/icons/risk-management.svg',
    details:
      'High-level site risk assessments, vulnerability audits, and tailored protective countermeasure planning.',
    scopePoints: [
      'Physical security audits and perimeter vulnerability mapping',
      'Prioritised mitigation plans aligned to operational budgets',
      'Ongoing compliance and standard-operating-procedure reviews',
    ],
  },
  {
    id: 'emergency-planning',
    categorySlug: 'security-services',
    categoryTitle: 'Security Services',
    number: '11',
    title: 'Emergency Planning',
    description: 'Plan roles, communication and response before an incident.',
    icon: '/icons/emergency-planning.svg',
    details:
      'Structured contingency planning, evacuation protocols, and 24/7 emergency escalation readiness.',
    scopePoints: [
      'Defined emergency roles, escalation trees and communication plans',
      'Firefighting awareness and evacuation drill coordination',
      '24/7 emergency support readiness across client sites',
    ],
  },
  {
    id: 'security-training',
    categorySlug: 'security-services',
    categoryTitle: 'Security Services',
    number: '12',
    title: 'Security Training',
    description: 'Build readiness for security duties and incident response.',
    icon: '/icons/security-training.svg',
    details:
      'Certified academy programmes covering security protocols, firefighting awareness, and incident response.',
    scopePoints: [
      'Training Academy instruction in core security protocols',
      'Firefighting, safety awareness and emergency response drills',
      'Continuous upskilling for officer readiness and service excellence',
    ],
  },
];

export const ABOUT_DATA = {
  companyName: 'Lumiere Security & Detective Services (LSDS)',
  foundedYear: '2009',
  headquarters: 'Chennai, India',
  founderName: 'Mr. Nantha Kumar',
  summary:
    'Lumiere Security & Detective Services is a professional security organization with its corporate office in Chennai. Promoted in 2009 by Mr. Nantha Kumar, who has undergone various courses in security and firefighting and has experience in general management, security and safety.',
  historyNote:
    'Since its establishment in 2009, LSDS has focused on delivering disciplined, ethical and customized security and investigative solutions — allowing client organizations to focus on their core business with confidence.',
  founderBackground:
    'Mr. Nantha Kumar brings hands-on expertise spanning general management, security operations, safety governance, and specialized coursework in security and firefighting.',
  pillars: [
    {
      title: 'Our Vision',
      subtitle: 'Customer-Centric Security Management',
      description:
        'Deliver world-class customer-centric security management services to our clients, keeping abreast with the latest technology and trends through Innovation, Cost Optimisation, and Customer Satisfaction.',
    },
    {
      title: 'Our Mission',
      subtitle: 'From Vision to Industry Leadership',
      description:
        'Consistently raise standards through our people and processes, provide the highest quality customized manned and electronic security solutions, and uphold the trust placed in us by internal and external stakeholders.',
    },
    {
      title: 'Core Values',
      subtitle: 'Ethical · Expert · Reliable',
      description:
        'Ethical — best of industry practices. Expert — skill level and knowledge competency. Reliable — service-oriented, credible and committed to long-standing business relationships.',
    },
  ] satisfies PillarItem[],
  strengths: [
    {
      number: '01',
      title: 'Established in 2009',
      description: 'Mr. Nantha Kumar founded Lumiere Security & Detective Services in 2009.',
    },
    {
      number: '02',
      title: 'Security & Safety Experience',
      description:
        'The founder’s background includes general management, security and safety, with coursework in security and firefighting.',
    },
    {
      number: '03',
      title: 'Protection & Investigations',
      description:
        'LSDS brings together security services, executive protection, intelligence-driven investigations and 24/7 command support.',
    },
  ] satisfies StrengthItem[],
};

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'corporate',
    number: '01',
    title: 'Corporate',
    subtitle: 'Offices, Business Parks & Commercial Campuses',
    description:
      'Tailored security guarding, visitor access control, executive protection and corporate investigation solutions for headquarters and commercial campuses.',
    focusAreas: [
      'Lobby reception security and smart credential access control',
      'Corporate due diligence, background verification and fraud review',
      'Executive protection for leadership and visiting dignitaries',
    ],
    recommendedServices: ['Manned Security', 'Access Control', 'Corporate Investigations'],
  },
  {
    id: 'healthcare',
    number: '02',
    title: 'Healthcare',
    subtitle: 'Hospitals, Clinics & Care Centres',
    description:
      'Compassionate, alert perimeter control, 24/7 monitoring and emergency readiness supporting safe environments for patients, staff and visitors.',
    focusAreas: [
      '24/7 sensitive-zone access management and crowd coordination',
      'Emergency response planning and fire-safety readiness',
      'Remote command centre monitoring across campus entry points',
    ],
    recommendedServices: ['Access Control', 'Emergency Planning', 'Remote Monitoring'],
  },
  {
    id: 'hospitality',
    number: '03',
    title: 'Hospitality',
    subtitle: 'Hotels, Resorts & Visitor Venues',
    description:
      'Discreet, guest-friendly security personnel, VIP close protection and AI-assisted surveillance preserving welcoming hospitality standards.',
    focusAreas: [
      'Discreet uniformed security trained in client service excellence',
      'Close protection and event security for VIP guests',
      'Intelligent surveillance and round-the-clock perimeter oversight',
    ],
    recommendedServices: ['Executive Protection', 'AI Surveillance', 'Security Training'],
  },
  {
    id: 'industrial',
    number: '04',
    title: 'Industrial',
    subtitle: 'Manufacturing Plants, Warehouses & Logistics Hubs',
    description:
      'High-level risk management, gatehouse control, asset-loss investigation and round-the-clock perimeter monitoring for industrial operations.',
    focusAreas: [
      'Strict gatehouse, material movement and perimeter patrols',
      'Site risk assessments and emergency contingency planning',
      'Investigative support for inventory shrinkage and irregular activity',
    ],
    recommendedServices: ['Risk Management', 'Manned Security', 'Fraud Detection'],
  },
];

export const CONTACT_INFO = {
  location: 'Chennai, Tamil Nadu, India',
  address:
    'Vetrivel Pandian Apartment, B2, First Floor, Rajarajeswari Nagar, Madipakkam, Chennai – 600091',
  phones: ['9282333496', '7200051546'],
  whatsappNumber: '919282333496',
  email: 'r.nantha.lss@gmail.com',
  licence: 'TN PSARA Licence: PSA/L/41/TN/2025/JUL/3/973 (Valid 02/07/2025 – 01/07/2030)',
  mapShortUrl:
    'https://www.google.com/maps/search/?api=1&query=Vetrivel+Pandian+Flats,+Rajarajeswari+Nagar,+Madipakkam,+Chennai+600091',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Vetrivel+Pandian+Flats,+Rajarajeswari+Nagar,+Madipakkam,+Chennai+600091',
  coordinates: {
    lat: 12.9616391,
    lng: 80.1964935,
  },
};
