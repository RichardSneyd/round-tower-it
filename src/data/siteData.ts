import {
  Code2,
  GraduationCap,
  Network,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';

export interface Service {
  id: string;
  category: string;
  title: string;
  tagline: string;
  summary: string;
  deliverables: string[];
  idealFor: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    id: 'msp',
    category: 'Managed IT & MSP',
    title: 'Managed IT support & cybersecurity',
    tagline: 'Proactive support, practical security, and a real local engineer.',
    summary:
      'Straightforward, ongoing IT care for growing Irish businesses. Keep devices patched, Microsoft 365 protected, and your team supported without being passed between call-centre queues.',
    deliverables: [
      'Proactive device monitoring and patch management',
      'Microsoft 365 administration, licensing, and migration',
      'MFA, identity, and endpoint security improvements',
      'Managed backups and disaster-recovery planning',
      'Remote helpdesk and local on-site support',
      'Clear recommendations and practical security guidance',
    ],
    idealFor: 'Small and medium businesses, professional practices, and retail teams',
    icon: ShieldCheck,
  },
  {
    id: 'networks',
    category: 'Cabling & Wi-Fi',
    title: 'Structured cabling & business networks',
    tagline: 'Reliable connections, tidy comms cabinets, and Wi-Fi that reaches.',
    summary:
      'Plan and install dependable network infrastructure for offices, shops, hospitality venues, and rural sites. Get a clear survey and a setup that suits your premises.',
    deliverables: [
      'Cat6 and Cat6A network cabling, termination, and labelling',
      'Fibre links, comms cabinets, and patch-panel tidy-ups',
      'Business Wi-Fi planning and access-point installation',
      'Network separation for staff, guests, and point-of-sale',
      'Wireless links for yards, outbuildings, and remote spaces',
      'Router, switch, and connectivity troubleshooting',
    ],
    idealFor: 'Hotels, offices, warehouses, farmyards, and new fit-outs',
    icon: Network,
  },
  {
    id: 'software',
    category: 'Web & Custom Software',
    title: 'Websites, software & useful automation',
    tagline: 'Make your online presence work harder and your admin work less.',
    summary:
      'From a sharp, mobile-friendly business website to a small internal tool or workflow automation, get practical software built around how your business works.',
    deliverables: [
      'Responsive business websites and online storefronts',
      'Search-friendly content and performance improvements',
      'Custom internal tools, forms, and customer portals',
      'Integrations between the systems your team already uses',
      'Python and PowerShell scripts for repetitive admin',
      'Ongoing updates, hosting guidance, and support',
    ],
    idealFor: 'Businesses ready to improve their website or simplify manual work',
    icon: Code2,
  },
  {
    id: 'training',
    category: 'IT Training',
    title: 'Practical IT & cybersecurity training',
    tagline: 'Confident people make a safer and more productive team.',
    summary:
      'Friendly, jargon-free sessions tailored to your staff and the tools they use. Training can be delivered at your workplace or remotely.',
    deliverables: [
      'Recognising phishing and social-engineering attempts',
      'Microsoft 365, Teams, OneDrive, and SharePoint workshops',
      'Safer passwords and multi-factor authentication',
      'Everyday data-protection and privacy habits',
      'Practical AI and automation guidance for staff',
      'New-starter and manager security briefings',
    ],
    idealFor: 'Teams who want practical guidance they can use straight away',
    icon: GraduationCap,
  },
];

export interface TrainingModule {
  title: string;
  duration: string;
  audience: string;
  badge: string;
  description: string;
  outcomes: string[];
}

export const trainingModules: TrainingModule[] = [
  {
    title: 'Phishing & cyber defence',
    duration: '90 minutes · On-site or remote',
    audience: 'All staff',
    badge: 'Popular',
    description:
      'Learn to spot suspicious links, invoice scams, impersonation attempts, and unexpected attachments before they become a problem.',
    outcomes: [
      'Recognise common email and messaging red flags',
      'Verify unusual payment or bank-detail requests',
      'Know how to report a suspicious message',
    ],
  },
  {
    title: 'Microsoft 365 & SharePoint',
    duration: 'Half-day · Hands-on',
    audience: 'Admin & operations',
    badge: 'Productivity',
    description:
      'Build better everyday habits across Teams, SharePoint, OneDrive, and shared documents, with examples from your own workflows.',
    outcomes: [
      'Share files safely with colleagues and customers',
      'Collaborate without version confusion',
      'Organise Teams channels and shared work',
    ],
  },
  {
    title: 'GDPR & everyday data care',
    duration: '2 hours · Practical',
    audience: 'Managers & frontline teams',
    badge: 'Data protection',
    description:
      'A plain-English session on handling customer and staff information safely in the day-to-day running of an Irish SME.',
    outcomes: [
      'Reduce accidental email and document-sharing mistakes',
      'Handle records and devices more safely',
      'Understand what to do if information goes astray',
    ],
  },
  {
    title: 'Practical AI for small business',
    duration: '2 hours · Interactive',
    audience: 'Owners & team leads',
    badge: 'New',
    description:
      'Explore useful AI-assisted workflows and set sensible guardrails before introducing new tools into your business.',
    outcomes: [
      'Identify information that should not be shared with public AI tools',
      'Use AI to support everyday writing and planning tasks',
      'Find workflows that could benefit from automation',
    ],
  },
];

export interface CoverageTown {
  name: string;
  county: string;
  driveTime: string;
  response: string;
  summary: string;
  industries: string[];
}

export const coverageTowns: CoverageTown[] = [
  {
    name: 'Ardmore',
    county: 'Co. Waterford',
    driveTime: 'Home base',
    response: 'On-site visits arranged locally',
    summary:
      'Based in Ardmore, with local support for hospitality, retail, and independent businesses.',
    industries: ['Hospitality & tourism', 'Retail', 'Local SMEs'],
  },
  {
    name: 'Youghal',
    county: 'Co. Cork',
    driveTime: '15 mins via N25',
    response: 'Typically within 30 minutes',
    summary:
      'Support for Youghal town and nearby commercial premises, from offices and shops to hospitality.',
    industries: ['Manufacturing', 'Clinics', 'Retail & cafés'],
  },
  {
    name: 'Dungarvan',
    county: 'Co. Waterford',
    driveTime: '20 mins via N25',
    response: 'Typically within 35 minutes',
    summary:
      'Supporting West Waterford businesses, professional practices, and growing local teams.',
    industries: ['Professional services', 'Hospitality', 'Local SMEs'],
  },
  {
    name: 'Cappoquin',
    county: 'Co. Waterford',
    driveTime: '25 mins',
    response: 'Typically within 40 minutes',
    summary:
      'Network and connectivity support for rural enterprises, agricultural businesses, and local offices.',
    industries: ['Agri-business', 'Logistics', 'SME offices'],
  },
  {
    name: 'Lismore',
    county: 'Co. Waterford',
    driveTime: '30 mins',
    response: 'Typically within 45 minutes',
    summary:
      'Practical technology support for local venues, professional services, and independent shops.',
    industries: ['Venues', 'Professional services', 'Retail & tourism'],
  },
  {
    name: 'Midleton',
    county: 'Co. Cork',
    driveTime: '35 mins via N25',
    response: 'Typically within 50 minutes',
    summary:
      'N25 corridor coverage for East Cork businesses looking for one approachable technology partner.',
    industries: ['Commercial offices', 'Distribution', 'Hospitality'],
  },
];

export const serviceAreas = [
  'Managed IT & MSP',
  'Cabling & Wi-Fi',
  'Web & custom software',
  'IT training',
] as const;

export const contactTowns = [
  'Ardmore',
  'Youghal',
  'Dungarvan',
  'Cappoquin',
  'Lismore',
  'Midleton',
  'Other Waterford / Cork',
] as const;
