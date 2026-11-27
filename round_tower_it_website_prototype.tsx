import React, { useState, useEffect } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  Link,
  NavLink,
  useLocation,
  useNavigate
} from 'react-router-dom';
import {
  ShieldCheck,
  Network,
  Code2,
  Terminal,
  GraduationCap,
  MapPin,
  Clock,
  Phone,
  Mail,
  CheckCircle2,
  ArrowRight,
  Menu,
  X,
  Server,
  Wifi,
  Cable,
  Cpu,
  Lock,
  Building2,
  Users,
  Sparkles,
  ChevronRight,
  FileCheck2,
  Activity,
  Wrench,
  Globe,
  Layers,
  AlertCircle,
  Calendar
} from 'lucide-react';

// ============================================================================
// 1. CUSTOM BRAND LOGO COMPONENT (Stacked Server-Rack Round Tower SVG)
// ============================================================================
const RoundTowerLogo = ({ darkText = true, showSubtext = true, className = '' }) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      {/* Custom SVG matching the stacked Server-Rack Round Tower emblem */}
      <svg
        width="38"
        height="48"
        viewBox="0 0 44 56"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
        aria-hidden="true"
      >
        {/* Conical Cap (Teal #0D9488) */}
        <path d="M22 2L13 15H31L22 2Z" fill="#0D9488" />
        {/* Finial tip */}
        <circle cx="22" cy="2" r="1.5" fill="#F59E0B" />

        {/* Server Tier 1 (Top) */}
        <rect x="13" y="17" width="18" height="7" rx="1.5" fill="#0F172A" />
        <circle cx="16.5" cy="20.5" r="1.3" fill="#F59E0B" />
        <line x1="21" y1="20.5" x2="28" y2="20.5" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />

        {/* Server Tier 2 (Middle) */}
        <rect x="12" y="26" width="20" height="7.5" rx="1.5" fill="#0F172A" />
        <circle cx="15.8" cy="29.75" r="1.3" fill="#F59E0B" />
        <line x1="20.5" y1="29.75" x2="28.5" y2="29.75" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />

        {/* Server Tier 3 (Lower) */}
        <rect x="11" y="35.5" width="22" height="7.5" rx="1.5" fill="#0F172A" />
        <circle cx="15" cy="39.25" r="1.3" fill="#10B981" />
        <line x1="20" y1="39.25" x2="29" y2="39.25" stroke="#334155" strokeWidth="1.5" strokeLinecap="round" />

        {/* Base Plinth with Traditional Round Tower Arched Doorway */}
        <path
          d="M10 45H34V52C34 53.1046 33.1046 54 32 54H12C10.8954 54 10 53.1046 10 52V45Z"
          fill="#0F172A"
        />
        {/* Arched Doorway Cutout */}
        <path
          d="M19.5 54V49.5C19.5 48.1193 20.6193 47 22 47C23.3807 47 24.5 48.1193 24.5 49.5V54H19.5Z"
          fill={darkText ? '#FFFFFF' : '#0B1120'}
        />
      </svg>

      <div className="flex flex-col">
        <span
          className={`font-extrabold tracking-tight text-lg leading-none ${
            darkText ? 'text-slate-900' : 'text-white'
          }`}
        >
          Round Tower <span className="text-teal-600">IT</span>
        </span>
        {showSubtext && (
          <span
            className={`text-[10px] font-semibold uppercase tracking-[0.18em] mt-1 ${
              darkText ? 'text-slate-500' : 'text-slate-400'
            }`}
          >
            Managed IT • Networks • Code
          </span>
        )}
      </div>
    </div>
  );
};

// ============================================================================
// 2. SEO & SCROLL UTILITY HOOKS
// ============================================================================
const usePageSEO = (title, description) => {
  useEffect(() => {
    document.title = title;
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = 'description';
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;
  }, [title, description]);
};

const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [pathname]);
  return null;
};

// ============================================================================
// 3. SHARED DATA CONSTANTS (Irish SME & N25 Corridor Context)
// ============================================================================
const COVERAGE_TOWNS = [
  {
    name: 'Ardmore',
    county: 'Co. Waterford',
    driveTime: 'HQ Base',
    sla: '< 15 Mins On-Site',
    highlight: 'Home base. Immediate dispatch for hospitality, retail, and local enterprises.',
    industries: ['Hospitality & Tourism', 'Retail & EPOS', 'Local SMEs']
  },
  {
    name: 'Youghal',
    county: 'Co. Cork',
    driveTime: '15 Mins via N25',
    sla: '< 30 Mins On-Site',
    highlight: 'Full commercial coverage across Youghal town centre, Foxhole Industrial Estate & strand.',
    industries: ['Manufacturing & Warehousing', 'Medical & Dental Clinics', 'Retail & Cafés']
  },
  {
    name: 'Dungarvan',
    county: 'Co. Waterford',
    driveTime: '20 Mins via N25',
    sla: '< 35 Mins On-Site',
    highlight: 'Supporting West Waterford’s commercial hub, professional practices, and business parks.',
    industries: ['Solicitors & Accountants', 'Pharma & MedTech Supply', 'Hospitality']
  },
  {
    name: 'Cappoquin',
    county: 'Co. Waterford',
    driveTime: '25 Mins',
    sla: '< 40 Mins On-Site',
    highlight: 'Structured cabling, point-to-point wireless bridges, and resilient connectivity for rural enterprises.',
    industries: ['Agri-Business & Food Production', 'Logistics & Yards', 'SME Offices']
  },
  {
    name: 'Lismore',
    county: 'Co. Waterford',
    driveTime: '30 Mins',
    sla: '< 45 Mins On-Site',
    highlight: 'Heritage-sensitive low-voltage cabling, estate Wi-Fi coverage, and managed Microsoft 365.',
    industries: ['Estates & Venues', 'Professional Services', 'Retail & Tourism']
  },
  {
    name: 'Midleton',
    county: 'Co. Cork',
    driveTime: '35 Mins via N25',
    sla: '< 50 Mins On-Site',
    highlight: 'Rapid N25 corridor access for growing East Cork businesses needing one unified tech partner.',
    industries: ['Commercial Offices', 'Distribution & Trade', 'Hospitality']
  }
];

const SERVICES_CATALOG = [
  {
    id: 'msp',
    category: 'Managed IT & MSP',
    title: 'Managed IT Support & Cybersecurity (MSP)',
    tagline: 'Proactive 24/7 monitoring, rapid helpdesk, and GDPR-ready security.',
    icon: ShieldCheck,
    color: 'teal',
    summary:
      'Fixed-fee monthly IT management designed for Irish SMEs (5 to 100+ seats). We prevent downtime before it disrupts your staff, secure your Microsoft 365 tenant, and provide direct engineer support—never a scripted overseas call centre.',
    deliverables: [
      '24/7 RMM (Remote Monitoring & Management) & automated patch management',
      'Microsoft 365 & Google Workspace administration, licensing & migration',
      'Entra ID (Azure AD) hardening, MFA enforcement & Conditional Access',
      'Endpoint Detection & Response (EDR) & managed next-gen antivirus',
      'Immutable 3-2-1 cloud & local backups with tested disaster recovery',
      'GDPR technical compliance documentation & Cyber Essentials readiness'
    ],
    idealFor: 'Solicitors, accountants, clinics, retail groups & growing SMEs'
  },
  {
    id: 'cabling',
    category: 'Cabling & Wi-Fi',
    title: 'Structured Cabling & Enterprise Networks',
    tagline: 'Clean server racks, Cat6A/fibre runs, and dead-zone-free commercial Wi-Fi.',
    icon: Network,
    color: 'amber',
    summary:
      'Great software fails on poor physical infrastructure. We design, install, terminate, and certify low-voltage structured cabling, comms cabinets, and high-density wireless networks built to last a decade.',
    deliverables: [
      'Cat6 & Cat6A structured data cabling termination, patching & labelling',
      'OM3/OM4 multimode & OS2 single-mode fibre optic backbone links',
      'Wall-mounted & floor-standing comms cabinet builds and rack tidy-ups',
      'Commercial Wi-Fi 6 / Wi-Fi 7 heatmapping & deployment (UniFi, Aruba, Cisco Meraki)',
      'Point-to-Point (PtP) wireless bridges connecting outbuildings, yards & farms',
      'PoE switching, VLAN segmentation (Guest / POS / Staff) & VoIP/CCTV readiness'
    ],
    idealFor: 'Hotels, warehouses, farmyards, new office fit-outs & refits'
  },
  {
    id: 'webdev',
    category: 'Web & Custom Software',
    title: 'Web Design, Custom Software & Scripting',
    tagline: 'Fast .ie websites, internal web portals, and automation scripts.',
    icon: Code2,
    color: 'teal',
    summary:
      'Unlike traditional IT support firms, we write production code. Whether you need a high-converting website, a bespoke customer booking portal, or Python/PowerShell scripts to automate repetitive admin, we build tailored tools that save hours every week.',
    deliverables: [
      'Bespoke, mobile-first business websites & e-commerce (.ie & .com)',
      'Technical SEO, Core Web Vitals speed optimisation & local search ranking',
      'Custom internal web applications, client portals & booking workflows',
      'API integrations linking accounting (Xero/Sage), EPOS, CRM & stock systems',
      'PowerShell, Bash & Python automation scripts for zero-touch admin',
      'Managed cloud hosting, SSL certificates & automated daily code backups'
    ],
    idealFor: 'Businesses outgrowing spreadsheets or needing a modern web presence'
  },
  {
    id: 'training',
    category: 'IT Training',
    title: 'Staff IT & Cybersecurity Awareness Training',
    tagline: 'Turn your team from your biggest security risk into your strongest firewall.',
    icon: GraduationCap,
    color: 'amber',
    summary:
      'Over 85% of Irish SME breaches start with a convincing phishing email or accidental credential leak. We deliver practical, jargon-free workshops on-site at your premises in Waterford or East Cork—tailored to your actual software stack.',
    deliverables: [
      'Phishing defence & social engineering awareness (with simulated campaigns)',
      'Microsoft 365, Teams, OneDrive & SharePoint productivity workshops',
      'Password manager rollout & multi-factor authentication (MFA) onboarding',
      'Practical GDPR data handling & clean-desk hygiene for front-line staff',
      'Safe AI adoption workshops (using Microsoft Copilot & ChatGPT securely)',
      '1-on-1 executive coaching & new-hire IT security induction sessions'
    ],
    idealFor: 'All staff teams, office administrators, hospitality & healthcare receptionists'
  }
];

const TRAINING_MODULES = [
  {
    title: 'Phishing & Cyber Defence Bootcamp',
    duration: '90 Mins • On-Site or Remote',
    level: 'All Staff',
    badge: 'Most Popular',
    description:
      'Interactive, real-world training teaching your team how to spot fraudulent invoices, CEO fraud, credential harvesting links, and malicious attachments before they click.',
    outcomes: [
      'Recognise red flags in Irish banking, Revenue & courier phishing lures',
      'Safely verify bank detail changes & supplier payment requests',
      'Report suspicious emails in one click and contain incidents early'
    ]
  },
  {
    title: 'Microsoft 365 & SharePoint Mastery',
    duration: 'Half-Day (3 Hours) • Hands-On',
    level: 'Admin & Operations',
    badge: 'Productivity',
    description:
      'Stop emailing file attachments back and forth. Learn how to structure SharePoint document libraries, collaborate live in Teams, and automate approvals.',
    outcomes: [
      'Clean folder permissions & secure external file sharing with clients',
      'Co-authoring Word/Excel documents in real time without version chaos',
      'Microsoft Teams meeting etiquette, channels & task tracking'
    ]
  },
  {
    title: 'GDPR & Data Hygiene for Irish SMEs',
    duration: '2 Hours • Compliance Focused',
    level: 'Managers & Front-Line',
    badge: 'Compliance',
    description:
      'Plain-English operational guidance on handling customer records, CCTV footage, HR files, and Subject Access Requests under Irish Data Protection Commission (DPC) standards.',
    outcomes: [
      'Lawful data retention, encryption & secure disposal of old hardware',
      'Avoiding accidental CC/BCC email breaches & misdirected faxes/scans',
      'Step-by-step breach response checklist for business owners'
    ]
  },
  {
    title: 'Practical AI & Automation for Small Business',
    duration: '2 Hours • Interactive Demo',
    level: 'Owners & Team Leads',
    badge: 'New for 2026',
    description:
      'Cut through the hype and learn how to safely use AI tools to draft tenders, summarise meetings, and automate repetitive admin without leaking sensitive company data.',
    outcomes: [
      'Data privacy rules: what never to paste into public AI tools',
      'Prompt templates for emails, SOPs, marketing & customer replies',
      'Identifying manual workflows ripe for custom script automation'
    ]
  }
];

// ============================================================================
// 4. NAVIGATION & FOOTER COMPONENTS
// ============================================================================
const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/services', label: 'Services' },
    { to: '/training', label: 'IT Training' },
    { to: '/coverage', label: 'Local Coverage' }
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-xs">
      {/* Top Micro-Bar for Local Trust & Direct Contact */}
      <div className="bg-slate-900 text-slate-300 text-xs py-1.5 px-4 hidden sm:block">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-teal-400 font-medium">
              <MapPin className="w-3.5 h-3.5" />
              Based in Ardmore, Co. Waterford • Serving Youghal, Dungarvan &amp; N25 Corridor
            </span>
          </div>
          <div className="flex items-center gap-5 font-mono">
            <a href="tel:+3532400000" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
              <Phone className="w-3 h-3 text-amber-400" />
              024 94XXX / 087 XXX XXXX
            </a>
            <a href="mailto:hello@roundtowerit.ie" className="hover:text-white transition-colors inline-flex items-center gap-1.5">
              <Mail className="w-3 h-3 text-teal-400" />
              hello@roundtowerit.ie
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-18 py-3">
          <Link to="/" aria-label="Round Tower IT Home">
            <RoundTowerLogo darkText={true} />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1 lg:gap-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `px-3.5 py-2 rounded-lg text-sm font-semibold transition-all ${
                    isActive
                      ? 'text-teal-700 bg-teal-50/90'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/70'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop Primary CTA */}
          <div className="hidden md:flex items-center gap-3">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm px-4 py-2.5 rounded-lg shadow-sm hover:shadow transition-all"
            >
              Book a Free Site Survey
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2.5 rounded-lg text-slate-700 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-500"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 pt-3 pb-6 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.to === '/'}
              className={({ isActive }) =>
                `block px-4 py-3 rounded-lg text-base font-semibold ${
                  isActive
                    ? 'bg-teal-50 text-teal-700'
                    : 'text-slate-700 hover:bg-slate-50'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <Link
              to="/contact"
              className="w-full flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-semibold py-3 px-4 rounded-lg shadow-sm"
            >
              Book a Free Site Survey
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="pt-3 flex flex-col gap-2 text-xs text-slate-500 px-2">
            <span className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-teal-600" />
              Ardmore, Co. Waterford • West Waterford &amp; East Cork
            </span>
            <span className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-teal-600" />
              hello@roundtowerit.ie
            </span>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand & Local USP */}
          <div className="space-y-4">
            <RoundTowerLogo darkText={false} />
            <p className="text-sm text-slate-400 leading-relaxed">
              Your single local technology partner from physical Cat6A cabling and server racks to 24/7 Managed IT, custom software, and staff cybersecurity training.
            </p>
            <div className="inline-flex items-center gap-2 text-xs font-mono bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-md text-teal-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              N25 Corridor Rapid Dispatch Active
            </div>
          </div>

          {/* Col 2: Services */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Core Capabilities
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Managed IT &amp; Cybersecurity (MSP)
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Low-Voltage Structured Cabling
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Commercial Wi-Fi 6/7 &amp; PtP Links
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Web Design &amp; Custom Software
                </Link>
              </li>
              <li>
                <Link to="/services" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Workflow Automation &amp; Scripting
                </Link>
              </li>
              <li>
                <Link to="/training" className="text-slate-400 hover:text-teal-400 transition-colors">
                  Staff IT &amp; Phishing Training
                </Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Service Areas */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Service Corridor
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center justify-between">
                <span>Ardmore, Co. Waterford</span>
                <span className="text-xs font-mono text-teal-400">HQ</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Youghal, Co. Cork</span>
                <span className="text-xs font-mono text-slate-500">15 mins</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Dungarvan, Co. Waterford</span>
                <span className="text-xs font-mono text-slate-500">20 mins</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Cappoquin &amp; Lismore</span>
                <span className="text-xs font-mono text-slate-500">25–30 mins</span>
              </li>
              <li className="flex items-center justify-between">
                <span>Midleton &amp; East Cork</span>
                <span className="text-xs font-mono text-slate-500">35 mins</span>
              </li>
            </ul>
            <div className="mt-4">
              <Link
                to="/coverage"
                className="text-xs font-semibold text-amber-400 hover:text-amber-300 inline-flex items-center gap-1"
              >
                View On-Site SLA Map <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Col 4: Contact & Registration */}
          <div>
            <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4">
              Get In Touch
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>Ardmore, Co. Waterford, P36 XXXX, Ireland</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>024 94XXX / 087 XXX XXXX</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>hello@roundtowerit.ie</span>
              </li>
            </ul>
            <div className="mt-5">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center w-full bg-teal-600 hover:bg-teal-500 text-white font-semibold text-sm py-2.5 px-4 rounded-lg transition-colors"
              >
                Request a Free Quote
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800/80 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Round Tower IT. All rights reserved. Trading in Ireland.</p>
          <div className="flex flex-wrap items-center gap-4 font-mono">
            <span>GDPR Compliant MSP</span>
            <span>•</span>
            <span>CRO Reg: Pending</span>
            <span>•</span>
            <span>roundtowerit.ie</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================================================
// 5. PAGE 1: HOME PAGE (Option 1 Light Clean + Option 2 Dark Engineering Blend)
// ============================================================================
const HomePage = () => {
  usePageSEO(
    'Round Tower IT | Managed IT, Cabling, Web Dev & Training in Ardmore, Youghal & Dungarvan',
    'Local Managed Service Provider (MSP), low-voltage structured cabling, custom software development, and staff IT training based in Ardmore, serving Waterford and East Cork.'
  );

  // Interactive quick-estimator state on homepage
  const [selectedNeed, setSelectedNeed] = useState('msp');
  const [staffCount, setStaffCount] = useState('5-15');

  const quickAdvice = {
    msp: {
      title: 'Managed IT & Cybersecurity Plan',
      recommendation:
        'Includes 24/7 RMM endpoint monitoring, Microsoft 365 management, EDR security, immutable cloud backups, and priority on-site dispatch.',
      badge: 'Fixed Monthly Per-User SLA'
    },
    cabling: {
      title: 'Structured Cabling & Commercial Wi-Fi Survey',
      recommendation:
        'On-site walkthrough in Ardmore, Youghal, or Dungarvan to map Cat6A/fibre runs, comms cabinet builds, and seamless Wi-Fi 6/7 coverage.',
      badge: 'Free On-Site Walkthrough'
    },
    dev: {
      title: 'Custom Web, Portal or Automation Sprint',
      recommendation:
        'Discovery session to scope your new .ie website, internal workflow portal, or PowerShell/Python automation scripts.',
      badge: 'Fixed-Scope Project Quote'
    },
    training: {
      title: 'On-Site Staff Phishing & M365 Workshop',
      recommendation:
        'Practical 90-minute or half-day session delivered directly at your premises for your team—tailored to your daily software tools.',
      badge: 'Half-Day & Per-Session Rates'
    }
  };

  return (
    <div>
      {/* HERO SECTION (Option 1: High-Contrast Approachable Light Aesthetic) */}
      <section className="relative overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50/70 pt-10 pb-16 lg:pt-16 lg:pb-24 border-b border-slate-200/80">
        {/* Subtle geometric grid backdrop */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#0F172A 1px, transparent 1px)',
            backgroundSize: '24px 24px'
          }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: SEO Headline & USPs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200/80 text-teal-800 text-xs font-bold tracking-wide uppercase">
                <MapPin className="w-3.5 h-3.5 text-teal-600" />
                Ardmore-Based • Serving West Waterford &amp; East Cork
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-extrabold text-slate-900 tracking-tight leading-[1.12]">
                Reliable IT, Infrastructure &amp; Custom Software for{' '}
                <span className="text-teal-600">Waterford &amp; East Cork</span>
              </h1>

              <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-2xl">
                One local engineering partner from the patch panel to production code. We deliver proactive{' '}
                <strong className="font-semibold text-slate-800">Managed IT (MSP)</strong>,{' '}
                <strong className="font-semibold text-slate-800">Cat6A &amp; fibre cabling</strong>,{' '}
                <strong className="font-semibold text-slate-800">bespoke web &amp; automation software</strong>, and{' '}
                <strong className="font-semibold text-slate-800">staff cybersecurity training</strong> across Ardmore, Youghal, and Dungarvan.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-md hover:shadow-lg transition-all text-base"
                >
                  Book a Free Site Survey
                  <ArrowRight className="w-5 h-5" />
                </Link>
                <Link
                  to="/services"
                  className="inline-flex items-center justify-center gap-2 bg-white hover:bg-slate-50 text-slate-800 font-bold px-6 py-3.5 rounded-xl border border-slate-300 shadow-xs transition-all text-base"
                >
                  Explore All Services
                </Link>
              </div>

              {/* Local Trust Micro-Badges */}
              <div className="pt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-slate-600 border-t border-slate-200/80">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Direct Engineer Access (No Call Centres)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>&lt; 30 Min N25 Corridor Dispatch</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  <span>Cabling, Cloud &amp; Code Under One Roof</span>
                </div>
              </div>
            </div>

            {/* Right Column: Visual Isometric Stack & Live Operations Card */}
            <div className="lg:col-span-5">
              <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xl p-6 sm:p-7 relative">
                {/* Floating Amber Local Badge */}
                <div className="absolute -top-3.5 right-6 bg-amber-500 text-slate-950 font-extrabold text-xs px-3 py-1 rounded-full shadow-sm">
                  100% Local On-Site &amp; Remote
                </div>

                {/* Top Card Header */}
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100">
                  <div>
                    <p className="text-xs font-mono uppercase tracking-wider text-slate-400">
                      End-to-End Stack Architecture
                    </p>
                    <h2 className="text-base font-bold text-slate-900 mt-0.5">
                      Physical Layer to Cloud &amp; Code
                    </h2>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    N25 Active
                  </span>
                </div>

                {/* 4-Layer Visual Stack Diagram */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:border-teal-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-teal-600/10 text-teal-700 flex items-center justify-center">
                        <Code2 className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Layer 4: Web, Apps &amp; Automation</p>
                        <p className="text-xs text-slate-500">React, .ie Websites, APIs &amp; Python/PowerShell</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-semibold">
                      BUILD
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:border-teal-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-900 text-amber-400 flex items-center justify-center">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Layer 3: Managed IT &amp; M365 Security</p>
                        <p className="text-xs text-slate-500">24/7 RMM, EDR, Entra ID &amp; Immutable Backups</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-slate-700 bg-slate-200/70 px-2 py-0.5 rounded font-semibold">
                      PROTECT
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:border-teal-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-amber-500/15 text-amber-700 flex items-center justify-center">
                        <Cable className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Layer 2: Structured Cabling &amp; Wi-Fi</p>
                        <p className="text-xs text-slate-500">Cat6A, Fibre Optics, Server Racks &amp; PtP Links</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-amber-800 bg-amber-100 px-2 py-0.5 rounded font-semibold">
                      CONNECT
                    </span>
                  </div>

                  <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/80 flex items-center justify-between hover:border-teal-300 transition-colors">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-teal-600/10 text-teal-700 flex items-center justify-center">
                        <GraduationCap className="w-5 h-5" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900">Layer 1: Staff Training &amp; Phishing Defence</p>
                        <p className="text-xs text-slate-500">On-site M365, GDPR &amp; Cyber Awareness Workshops</p>
                      </div>
                    </div>
                    <span className="text-[11px] font-mono text-teal-700 bg-teal-50 px-2 py-0.5 rounded font-semibold">
                      EMPOWER
                    </span>
                  </div>
                </div>

                {/* Bottom Card Metric Strip */}
                <div className="mt-5 pt-4 border-t border-slate-100 grid grid-cols-3 gap-2 text-center">
                  <div>
                    <p className="text-xs text-slate-400">Base HQ</p>
                    <p className="text-sm font-bold text-slate-900">Ardmore</p>
                  </div>
                  <div className="border-x border-slate-100">
                    <p className="text-xs text-slate-400">Youghal / Dungarvan</p>
                    <p className="text-sm font-bold text-teal-600">15–20 Mins</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Accountability</p>
                    <p className="text-sm font-bold text-slate-900">Single Vendor</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* REGIONAL COVERAGE STRIP (Borrowed from Option 2 for Instant Local SEO & Trust) */}
      <section className="bg-slate-900 text-white py-5 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-amber-400 shrink-0">
              <Clock className="w-4 h-4" />
              <span>Rapid On-Site Dispatch:</span>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm sm:text-base font-bold">
              <span>Ardmore</span>
              <span className="text-teal-400">•</span>
              <span>Youghal</span>
              <span className="text-teal-400">•</span>
              <span>Dungarvan</span>
              <span className="text-teal-400">•</span>
              <span>Cappoquin</span>
              <span className="text-teal-400">•</span>
              <span>Lismore</span>
              <span className="text-teal-400">•</span>
              <span>Midleton</span>
            </div>

            <Link
              to="/coverage"
              className="text-xs font-semibold text-teal-300 hover:text-white inline-flex items-center gap-1 shrink-0"
            >
              Check Response Times <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5 CORE SERVICE PILLARS GRID (Light, Approachable & Clear) */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
              Core Capabilities
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Complete Business Technology—Engineered for Local SMEs
            </h2>
            <p className="text-slate-600 mt-3 text-base sm:text-lg">
              Most IT firms only fix laptops, leaving you to hire separate contractors for cabling, websites, and automation. We handle the entire stack seamlessly.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Pillar 1 */}
            <div className="group bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-600/10 text-teal-700 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Managed IT &amp; Cybersecurity (MSP)
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Proactive 24/7 RMM monitoring, Microsoft 365 administration, Entra ID security hardening, EDR antivirus, and immutable backups for total peace of mind.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-600 pt-2"
              >
                View MSP Plans <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 2 */}
            <div className="group bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <Network className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Low-Voltage Cabling &amp; Wi-Fi
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Cat6A structured data cabling, fibre optic links, tidy server rack builds, commercial Wi-Fi 6/7 mesh, and long-range Point-to-Point wireless bridges.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-600 pt-2"
              >
                Explore Infrastructure <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 3 */}
            <div className="group bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-teal-600/10 text-teal-700 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <Globe className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Web Design &amp; Custom Software
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Fast, SEO-optimised <code className="text-xs bg-slate-200/70 px-1 py-0.5 rounded">.ie</code> websites, e-commerce storefronts, and custom internal web portals tailored to how your business actually operates.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-600 pt-2"
              >
                See Web &amp; App Dev <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 4 */}
            <div className="group bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-slate-900 text-amber-400 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <Terminal className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Workflow Automation &amp; Scripting
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Eliminate repetitive copy-paste admin. We build custom PowerShell &amp; Python scripts and API integrations linking your EPOS, CRM, and accounting tools.
                </p>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-600 pt-2"
              >
                Automate Your Admin <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 5 */}
            <div className="group bg-slate-50/70 hover:bg-white rounded-2xl p-6 border border-slate-200/90 hover:border-teal-400 hover:shadow-lg transition-all flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-amber-500/15 text-amber-700 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:text-slate-950 transition-colors">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Staff IT &amp; Cybersecurity Training
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">
                  Practical on-site phishing defence, Microsoft 365 &amp; SharePoint mastery, and GDPR data hygiene workshops delivered right at your premises.
                </p>
              </div>
              <Link
                to="/training"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 group-hover:text-teal-600 pt-2"
              >
                Browse Training Workshops <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Pillar 6: Interactive Quick-Scope Card */}
            <div className="bg-slate-900 text-white rounded-2xl p-6 border border-slate-800 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-mono uppercase tracking-wider text-amber-400 mb-2">
                  Not Sure Where to Start?
                </span>
                <h3 className="text-xl font-bold text-white mb-2">
                  Free On-Site IT &amp; Network Audit
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-4">
                  We’ll visit your premises anywhere between Youghal and Dungarvan, inspect your comms rack, Wi-Fi, and security posture, and give you a plain-English report.
                </p>
              </div>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-sm py-3 px-4 rounded-xl transition-colors"
              >
                Schedule Free Walkthrough
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHY LOCAL USP SECTION */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
              The Local Advantage
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900 mt-2 tracking-tight">
              Why Partner With an Ardmore Engineer Instead of a Distant Call Centre?
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold mb-4">
                <MapPin className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Minutes Away on the N25</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                When a core switch fails or a POS line goes down, waiting 48 hours for a technician from Dublin or Cork City isn’t viable. We’re 15–20 minutes from Youghal and Dungarvan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold mb-4">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">No Finger-Pointing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Because we terminate your Cat6A cables, configure your firewall, manage your Microsoft 365, and build your website, you never get caught between vendors blaming each other.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center font-bold mb-4">
                <Users className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Senior Engineer Access</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                You speak directly with the engineer who designed your network and wrote your scripts—zero Tier-1 ticket ping-pong and plain-English explanations every time.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs">
              <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-700 flex items-center justify-center font-bold mb-4">
                <FileCheck2 className="w-5 h-5" />
              </div>
              <h3 className="font-bold text-slate-900 text-lg mb-2">Transparent Local Pricing</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Clear, predictable monthly MSP retainers and fixed-quote cabling or software scopes—tailored to the budgets of independent Munster businesses.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OPTION 2 BLEND: DARK-MODE ENGINEERING & STACK SHOWCASE */}
      <section className="py-16 lg:py-24 bg-[#0B1120] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-800/90 border border-slate-700 text-teal-400 text-xs font-mono uppercase tracking-wider">
                <Cpu className="w-3.5 h-3.5" />
                Enterprise Standards, Local Delivery
              </div>

              <h2 className="text-2xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                Engineered Properly From the Comms Cabinet Up
              </h2>

              <p className="text-slate-300 text-base leading-relaxed">
                Whether we’re dressing a 24-port patch panel in a Dungarvan office, deploying VLAN-segmented Wi-Fi in a Youghal hotel, or writing a Python script to sync stock data, we adhere to strict engineering standards.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <p className="text-xs font-mono text-amber-400 uppercase mb-1">Networking &amp; Wi-Fi</p>
                  <p className="text-sm font-semibold text-white">
                    Ubiquiti UniFi, Cisco Meraki, Aruba, MikroTik, VLANs &amp; WireGuard VPNs
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <p className="text-xs font-mono text-teal-400 uppercase mb-1">Cabling &amp; Physical</p>
                  <p className="text-sm font-semibold text-white">
                    Cat6 / Cat6A Shielded, OM4/OS2 Fibre, PoE++ &amp; Neat Patch Management
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <p className="text-xs font-mono text-teal-400 uppercase mb-1">Cloud &amp; Endpoint</p>
                  <p className="text-sm font-semibold text-white">
                    Microsoft 365, Entra ID, Intune MDM, Defender EDR &amp; Immutable Backups
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800">
                  <p className="text-xs font-mono text-amber-400 uppercase mb-1">Web &amp; Automation</p>
                  <p className="text-sm font-semibold text-white">
                    React, TypeScript, Node.js, Python, PowerShell &amp; REST API Integrations
                  </p>
                </div>
              </div>
            </div>

            {/* Interactive Solution Finder Widget */}
            <div className="lg:col-span-6">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <span className="text-xs font-mono text-teal-400 uppercase">Interactive Scope Helper</span>
                    <h3 className="text-xl font-bold text-white mt-0.5">
                      Configure Your Business Needs
                    </h3>
                  </div>
                  <Activity className="w-6 h-6 text-amber-400" />
                </div>

                {/* Step 1: Select Primary Area */}
                <div className="mb-5">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    1. Primary Focus Area
                  </label>
                  <div className="grid grid-cols-2 gap-2.5">
                    {[
                      { id: 'msp', label: 'Managed IT & Security' },
                      { id: 'cabling', label: 'Cabling & Wi-Fi' },
                      { id: 'dev', label: 'Web & Custom Code' },
                      { id: 'training', label: 'Staff IT Training' }
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setSelectedNeed(item.id)}
                        className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold text-left border transition-all ${
                          selectedNeed === item.id
                            ? 'bg-teal-600 border-teal-500 text-white shadow-sm'
                            : 'bg-slate-950/70 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Step 2: Team / Site Size */}
                <div className="mb-6">
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400 mb-2.5">
                    2. Team or Premises Size
                  </label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {['1-4 Staff', '5-15 Staff', '15-50+ Staff'].map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setStaffCount(size)}
                        className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold border transition-all ${
                          staffCount === size
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:border-slate-700'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Dynamic Recommendation Output */}
                <div className="p-4 sm:p-5 rounded-xl bg-slate-950 border border-slate-800 mb-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <h4 className="font-bold text-white text-base">
                      {quickAdvice[selectedNeed].title}
                    </h4>
                    <span className="text-[11px] font-mono bg-teal-500/15 text-teal-300 border border-teal-500/30 px-2.5 py-0.5 rounded-full">
                      {quickAdvice[selectedNeed].badge}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {quickAdvice[selectedNeed].recommendation}
                  </p>
                  <p className="text-xs font-mono text-slate-400 mt-3">
                    Tailored for: <span className="text-amber-400">{staffCount}</span> • Local N25 Corridor Support Included
                  </p>
                </div>

                <Link
                  to="/contact"
                  className="w-full inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-500 text-white font-bold py-3.5 px-5 rounded-xl transition-colors"
                >
                  Request Tailored Quote for This Setup
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 6. PAGE 2: SERVICES & SLA PACKAGES PAGE
// ============================================================================
const ServicesPage = () => {
  usePageSEO(
    'IT Services, Structured Cabling & Custom Software | Round Tower IT',
    'Explore Managed IT (MSP), Cat6A & fibre cabling, commercial Wi-Fi, bespoke web development, automation scripting, and staff training in Waterford & East Cork.'
  );

  const [activeFilter, setActiveFilter] = useState('All');

  const categories = ['All', 'Managed IT & MSP', 'Cabling & Wi-Fi', 'Web & Custom Software', 'IT Training'];

  const filteredServices =
    activeFilter === 'All'
      ? SERVICES_CATALOG
      : SERVICES_CATALOG.filter((s) => s.category === activeFilter);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Page Header */}
      <section className="bg-white border-b border-slate-200 pt-12 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
            Full-Stack Technology Services
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Infrastructure, Managed IT &amp; Bespoke Code
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mt-4 leading-relaxed">
            Built for Irish SMEs across Ardmore, Youghal, Dungarvan, and surrounding towns. Engage us for a single structured cabling project, a new <code className="text-sm bg-slate-100 px-1.5 py-0.5 rounded">.ie</code> website, or full 24/7 managed IT support.
          </p>

          {/* Interactive Category Filter Tabs */}
          <div className="flex flex-wrap gap-2 mt-8">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2.5 rounded-xl text-sm font-bold transition-all ${
                  activeFilter === cat
                    ? 'bg-slate-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Detailed Service Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-8">
        {filteredServices.map((service) => {
          const IconComponent = service.icon;
          return (
            <div
              key={service.id}
              className="bg-white rounded-2xl border border-slate-200/90 shadow-xs overflow-hidden"
            >
              <div className="p-6 sm:p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6 pb-6 border-b border-slate-100">
                  <div className="flex items-start gap-4">
                    <div
                      className={`w-13 h-13 rounded-xl flex items-center justify-center shrink-0 ${
                        service.color === 'teal'
                          ? 'bg-teal-600/10 text-teal-700'
                          : 'bg-amber-500/15 text-amber-700'
                      }`}
                    >
                      <IconComponent className="w-7 h-7" />
                    </div>
                    <div>
                      <span className="text-xs font-mono font-bold uppercase tracking-wider text-teal-600">
                        {service.category}
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-0.5">
                        {service.title}
                      </h2>
                      <p className="text-slate-500 font-medium mt-1">{service.tagline}</p>
                    </div>
                  </div>

                  <Link
                    to="/contact"
                    className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-5 py-3 rounded-xl shrink-0 transition-colors"
                  >
                    Enquire About This Service
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-6">
                  <div className="lg:col-span-5 space-y-4">
                    <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                      {service.summary}
                    </p>
                    <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80">
                      <p className="text-xs font-mono uppercase text-slate-400 mb-1">Ideal For</p>
                      <p className="text-sm font-bold text-slate-800">{service.idealFor}</p>
                    </div>
                  </div>

                  <div className="lg:col-span-7">
                    <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 mb-3">
                      Technical Specifications &amp; Deliverables
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.deliverables.map((item, idx) => (
                        <div
                          key={idx}
                          className="flex items-start gap-2.5 p-3 rounded-xl bg-slate-50/70 border border-slate-100"
                        >
                          <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                          <span className="text-sm text-slate-700 leading-snug">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* MSP SLA TIERS COMPARISON */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
            Predictable Monthly Retainers
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Managed IT (MSP) Support Tiers
          </h2>
          <p className="text-slate-600 text-sm sm:text-base mt-2">
            Transparent per-user or per-site agreements with zero hidden call-out surprises along the N25 corridor.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Tier 1 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-slate-500 uppercase">Tier 01</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">Essential Care</h3>
              <p className="text-sm text-slate-500 mt-1">
                Proactive monitoring &amp; patching for small offices (1–10 staff).
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  24/7 RMM health &amp; uptime monitoring
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Automated Windows &amp; third-party patching
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Managed EDR Endpoint Antivirus
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Remote helpdesk (Mon–Fri, 8:30–17:30)
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="mt-8 w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-sm text-slate-800 transition-colors"
            >
              Request Essential Quote
            </Link>
          </div>

          {/* Tier 2 (Highlighted) */}
          <div className="bg-slate-900 text-white rounded-2xl border-2 border-teal-500 p-7 shadow-xl flex flex-col justify-between relative">
            <div className="absolute -top-3.5 right-6 bg-teal-500 text-slate-950 font-extrabold text-xs px-3 py-1 rounded-full">
              Most Popular for Irish SMEs
            </div>
            <div>
              <span className="text-xs font-mono font-bold text-teal-400 uppercase">Tier 02</span>
              <h3 className="text-xl font-extrabold text-white mt-1">Complete Managed IT</h3>
              <p className="text-sm text-slate-300 mt-1">
                Unlimited remote &amp; local on-site support plus full M365 &amp; backup protection.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-200">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  Everything in Essential Care
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  Unlimited remote &amp; priority N25 on-site dispatch
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  Microsoft 365 &amp; Google Workspace admin + backups
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0" />
                  Firewall, switch &amp; Wi-Fi management
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  Annual staff phishing awareness workshop included
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="mt-8 w-full inline-flex items-center justify-center py-3 px-4 rounded-xl bg-teal-600 hover:bg-teal-500 font-bold text-sm text-white transition-colors"
            >
              Book Free Site Assessment
            </Link>
          </div>

          {/* Tier 3 */}
          <div className="bg-white rounded-2xl border border-slate-200 p-7 flex flex-col justify-between">
            <div>
              <span className="text-xs font-mono font-bold text-amber-600 uppercase">Tier 03</span>
              <h3 className="text-xl font-extrabold text-slate-900 mt-1">Co-Managed &amp; Custom Dev</h3>
              <p className="text-sm text-slate-500 mt-1">
                Retained infrastructure, automation scripting &amp; web engineering hours.
              </p>
              <ul className="mt-6 space-y-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Everything in Complete Managed IT
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Dedicated monthly software &amp; scripting hours
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Website hosting, SEO &amp; continuous updates
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0" />
                  Quarterly vCIO roadmap &amp; GDPR audit review
                </li>
              </ul>
            </div>
            <Link
              to="/contact"
              className="mt-8 w-full inline-flex items-center justify-center py-2.5 px-4 rounded-xl border border-slate-300 hover:bg-slate-50 font-bold text-sm text-slate-800 transition-colors"
            >
              Discuss Custom Retainer
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 7. PAGE 3: DEDICATED IT & CYBERSECURITY TRAINING PAGE
// ============================================================================
const TrainingPage = () => {
  usePageSEO(
    'Staff Cybersecurity & Microsoft 365 Training | Round Tower IT Waterford & Cork',
    'On-site phishing awareness, GDPR data hygiene, and Microsoft 365 productivity workshops for Irish SMEs in Ardmore, Youghal, and Dungarvan.'
  );

  const [selectedWorkshop, setSelectedWorkshop] = useState(TRAINING_MODULES[0].title);
  const navigate = useNavigate();

  const handleBookWorkshop = (workshopTitle) => {
    setSelectedWorkshop(workshopTitle);
    navigate('/contact', { state: { preselectedService: 'IT Training', workshop: workshopTitle } });
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 pt-12 pb-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-bold uppercase">
                <GraduationCap className="w-4 h-4 text-amber-600" />
                On-Site Across Waterford &amp; East Cork
              </div>
              <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Practical IT &amp; Cybersecurity Training for Your Team
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                You can install the best firewall in the world, but one clicked phishing link or misconfigured SharePoint folder can still halt your business. We deliver jargon-free, hands-on workshops directly at your premises in Ardmore, Youghal, or Dungarvan.
              </p>
              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-6 py-3.5 rounded-xl shadow-sm transition-colors"
                >
                  Book an On-Site Workshop
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 shadow-lg space-y-4">
                <h2 className="text-lg font-bold text-amber-400 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5" />
                  Why Local In-Person Training Works Better
                </h2>
                <ul className="space-y-3 text-sm text-slate-300">
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Tailored to your actual setup:</strong> We train your staff on the exact Microsoft 365, EPOS, or cloud tools they use every day.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Irish-specific scam examples:</strong> Real examples of fraudulent SEPA/IBAN change requests, Revenue lures, and WhatsApp impersonations.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                    <span>
                      <strong className="text-white">Zero travel for your staff:</strong> We come to your boardroom, hotel function room, or office before opening hours or at lunch.
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Curriculum Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
        <div className="mb-10">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
            2026 Workshop Catalogue
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-1">
            Core Training Modules
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TRAINING_MODULES.map((mod, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs flex flex-col justify-between hover:border-teal-400 transition-all"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono font-semibold text-slate-500">
                    {mod.duration}
                  </span>
                  <span className="text-xs font-bold bg-teal-50 text-teal-700 border border-teal-200 px-2.5 py-0.5 rounded-full">
                    {mod.badge}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 mb-2">{mod.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-5">{mod.description}</p>

                <div className="space-y-2 mb-6">
                  <p className="text-xs font-mono uppercase text-slate-400 font-bold">
                    Key Staff Outcomes:
                  </p>
                  {mod.outcomes.map((outcome, i) => (
                    <div key={i} className="flex items-start gap-2 text-sm text-slate-700">
                      <CheckCircle2 className="w-4 h-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Audience: {mod.level}</span>
                <button
                  type="button"
                  onClick={() => handleBookWorkshop(mod.title)}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-teal-700 hover:text-teal-600"
                >
                  Book This Session <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 8. PAGE 4: LOCAL COVERAGE & N25 CORRIDOR PAGE
// ============================================================================
const CoveragePage = () => {
  usePageSEO(
    'Local IT Support Coverage: Ardmore, Youghal, Dungarvan & Midleton | Round Tower IT',
    'Rapid N25 corridor on-site IT support, structured cabling, and MSP services across Ardmore, Youghal, Dungarvan, Cappoquin, Lismore, and Midleton.'
  );

  const [selectedTown, setSelectedTown] = useState(COVERAGE_TOWNS[0]);

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header */}
      <section className="bg-white border-b border-slate-200 pt-12 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
            West Waterford &amp; East Cork Service Radius
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Based in Ardmore. On-Site Across the N25 Corridor in Minutes.
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mt-4 leading-relaxed">
            Being strategically positioned in Ardmore allows us to serve businesses across both Co. Waterford and East Cork without city-centre traffic delays. Click any town below to check our typical on-site SLA dispatch time.
          </p>
        </div>
      </section>

      {/* Interactive Town Selector & SLA Detail Panel */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Town Buttons */}
          <div className="lg:col-span-5 space-y-2.5">
            {COVERAGE_TOWNS.map((town) => {
              const isSelected = selectedTown.name === town.name;
              return (
                <button
                  key={town.name}
                  type="button"
                  onClick={() => setSelectedTown(town)}
                  className={`w-full p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                      : 'bg-white border-slate-200/90 text-slate-800 hover:border-teal-400'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <MapPin
                      className={`w-5 h-5 ${isSelected ? 'text-amber-400' : 'text-teal-600'}`}
                    />
                    <div>
                      <p className="font-bold text-base">{town.name}</p>
                      <p className={`text-xs ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                        {town.county}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-md ${
                      isSelected
                        ? 'bg-teal-600 text-white'
                        : 'bg-slate-100 text-slate-700'
                    }`}
                  >
                    {town.driveTime}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Selected Town Details */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-sm h-full flex flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
                  <div>
                    <span className="text-xs font-mono uppercase text-teal-600 font-bold">
                      {selectedTown.county}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                      {selectedTown.name} Service Hub
                    </h2>
                  </div>
                  <div className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold">
                    Target SLA: {selectedTown.sla}
                  </div>
                </div>

                <p className="text-slate-600 text-base leading-relaxed mt-5">
                  {selectedTown.highlight}
                </p>

                <div className="mt-6">
                  <h3 className="text-xs font-mono uppercase text-slate-400 font-bold mb-3">
                    Key Local Sectors Supported in {selectedTown.name}:
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedTown.industries.map((ind) => (
                      <span
                        key={ind}
                        className="px-3.5 py-1.5 rounded-lg bg-slate-100 text-slate-800 text-sm font-semibold"
                      >
                        {ind}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200/80 grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-400 font-mono uppercase">Remote Helpdesk</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">
                      &lt; 15 Mins Initial Engineer Response
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-mono uppercase">Site Surveys &amp; Cabling</p>
                    <p className="text-sm font-bold text-slate-900 mt-0.5">
                      Free Initial Walkthrough in {selectedTown.name}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Located slightly outside these towns? We also cover Waterford City &amp; Cork suburbs by arrangement.
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold text-sm px-5 py-3 rounded-xl shrink-0"
                >
                  Book Visit in {selectedTown.name}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Local Industries Grid */}
        <div className="mt-16">
          <h2 className="text-2xl font-extrabold text-slate-900 mb-6">
            Tailored Solutions for Munster’s Core Industries
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {[
              {
                title: 'Hospitality & Tourism',
                desc: 'High-density guest Wi-Fi, segmented EPOS networks, booking websites & reliable outdoor/terrace coverage.'
              },
              {
                title: 'Professional Practices',
                desc: 'GDPR-compliant encrypted laptops, Microsoft 365 & SharePoint document security, and rapid helpdesk for solicitors & clinics.'
              },
              {
                title: 'Agri-Business & Yards',
                desc: 'Point-to-Point wireless bridges linking farmhouses, milking parlours & sheds, rugged outdoor access points & CCTV networks.'
              },
              {
                title: 'Retail & Trade Counters',
                desc: 'Zero-downtime broadband failover (4G/5G backup), tidy counter cabling, stock/accounting integrations & local SEO.'
              }
            ].map((sector) => (
              <div
                key={sector.title}
                className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs"
              >
                <Building2 className="w-6 h-6 text-teal-600 mb-3" />
                <h3 className="font-bold text-slate-900 mb-1.5">{sector.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{sector.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 9. PAGE 5: CONTACT & SITE SURVEY BOOKING PAGE
// ============================================================================
const ContactPage = () => {
  usePageSEO(
    'Book a Free Site Survey or Request a Quote | Round Tower IT Ardmore',
    'Contact Round Tower IT in Ardmore, Co. Waterford for Managed IT quotes, low-voltage cabling site surveys, custom web development, or staff training.'
  );

  const location = useLocation();
  const preselected = location.state?.preselectedService;
  const preselectedWorkshop = location.state?.workshop;

  const [formData, setFormData] = useState({
    fullName: '',
    businessName: '',
    email: '',
    phone: '',
    town: 'Ardmore',
    services: preselected ? [preselected] : ['Managed IT & MSP'],
    urgency: 'Within 2–4 Weeks',
    notes: preselectedWorkshop ? `Interested in workshop: ${preselectedWorkshop}` : ''
  });

  const [submitted, setSubmitted] = useState(false);

  const serviceOptions = [
    'Managed IT & MSP',
    'Low-Voltage Cabling & Wi-Fi',
    'Web Design & Development',
    'Custom Software & Scripts',
    'IT Training'
  ];

  const toggleService = (service) => {
    setFormData((prev) => {
      const exists = prev.services.includes(service);
      return {
        ...prev,
        services: exists
          ? prev.services.filter((s) => s !== service)
          : [...prev.services, service]
      };
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      <section className="bg-white border-b border-slate-200 pt-12 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-mono font-bold uppercase tracking-widest text-teal-600">
            Direct Engineer Consultation
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 mt-2 tracking-tight">
            Book a Free Site Survey or Request a Quote
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mt-3">
            Tell us a little about your premises and what you’d like to improve. We’ll reply the same business day—no pushy sales reps, just straight answers from an Ardmore engineer.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Form Column */}
          <div className="lg:col-span-8">
            {submitted ? (
              <div className="bg-white rounded-2xl border-2 border-teal-500 p-8 sm:p-10 shadow-md space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-teal-50 text-teal-600 flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
                  Enquiry Received—Thank You, {formData.fullName || 'there'}!
                </h2>
                <p className="text-slate-600 leading-relaxed">
                  We have logged your request for <strong className="text-slate-900">{formData.businessName || 'your business'}</strong> in <strong className="text-slate-900">{formData.town}</strong>. We will review your requirements and reach out via phone or email within 4 business hours.
                </p>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-sm space-y-1.5">
                  <p>
                    <span className="font-semibold text-slate-700">Selected Areas:</span>{' '}
                    {formData.services.length > 0 ? formData.services.join(', ') : 'General Consultation'}
                  </p>
                  <p>
                    <span className="font-semibold text-slate-700">Timeline:</span> {formData.urgency}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-teal-700 hover:text-teal-600 pt-2"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white rounded-2xl border border-slate-200/90 p-6 sm:p-8 shadow-xs space-y-6"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Seán O'Connor"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Business / Organisation Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Cliff View Hotel / Harbour Dental"
                      value={formData.businessName}
                      onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="sean@company.ie"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="087 123 4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">
                      Town / Location
                    </label>
                    <select
                      value={formData.town}
                      onChange={(e) => setFormData({ ...formData, town: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-slate-900 bg-white focus:outline-none focus:ring-2 focus:ring-teal-500"
                    >
                      <option value="Ardmore">Ardmore</option>
                      <option value="Youghal">Youghal</option>
                      <option value="Dungarvan">Dungarvan</option>
                      <option value="Cappoquin">Cappoquin</option>
                      <option value="Lismore">Lismore</option>
                      <option value="Midleton">Midleton</option>
                      <option value="Other Waterford / Cork">Other (Waterford / Cork)</option>
                    </select>
                  </div>
                </div>

                {/* Multi-select Services Checkboxes */}
                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-2">
                    What Can We Help You With? (Select all that apply)
                  </label>
                  <div className="flex flex-wrap gap-2.5">
                    {serviceOptions.map((srv) => {
                      const active = formData.services.includes(srv);
                      return (
                        <button
                          key={srv}
                          type="button"
                          onClick={() => toggleService(srv)}
                          className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all inline-flex items-center gap-1.5 ${
                            active
                              ? 'bg-teal-600 border-teal-600 text-white shadow-xs'
                              : 'bg-slate-50 border-slate-300 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          {active && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {srv}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Preferred Timeline
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                    {['Urgent / Immediate Issue', 'Within 2–4 Weeks', 'Planning / Future Quote'].map(
                      (t) => (
                        <button
                          key={t}
                          type="button"
                          onClick={() => setFormData({ ...formData, urgency: t })}
                          className={`py-2.5 px-3 rounded-xl text-xs font-semibold border transition-all ${
                            formData.urgency === t
                              ? 'bg-slate-900 border-slate-900 text-white'
                              : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
                          }`}
                        >
                          {t}
                        </button>
                      )
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-800 mb-1.5">
                    Project or Support Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your number of staff, cabling drops needed, Wi-Fi dead zones, website goals, or manual admin you want automated..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-teal-600 hover:bg-teal-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all text-base"
                >
                  Send Enquiry &amp; Request Survey
                  <ArrowRight className="w-5 h-5" />
                </button>
              </form>
            )}
          </div>

          {/* Right Direct Contact Sidebar */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-7 border border-slate-800 space-y-5">
              <h3 className="text-lg font-bold text-white">Direct Ardmore Contact</h3>
              <p className="text-sm text-slate-300 leading-relaxed">
                Prefer a quick phone chat before booking a walkthrough? Call or email directly.
              </p>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">024 94XXX / 087 XXX XXXX</p>
                    <p className="text-xs text-slate-400">Mon–Fri, 8:30am – 6:00pm (24/7 SLA Emergency Line for MSP Clients)</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">hello@roundtowerit.ie</p>
                    <p className="text-xs text-slate-400">Same-day response on all quotes &amp; surveys</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-teal-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="font-bold text-white">Ardmore, Co. Waterford</p>
                    <p className="text-xs text-slate-400">
                      On-site coverage across West Waterford &amp; East Cork
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-3">
              <h4 className="font-bold text-slate-900 text-base">
                What Happens During a Free Site Survey?
              </h4>
              <ol className="space-y-2.5 text-sm text-slate-600 list-decimal list-inside">
                <li>We inspect your broadband router, comms rack, and Wi-Fi coverage.</li>
                <li>We review your Microsoft 365 security, backups, and pain points.</li>
                <li>You receive a clear, fixed-price written proposal within 48 hours—zero obligation.</li>
              </ol>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

// ============================================================================
// 10. MAIN APP COMPONENT WITH REACT ROUTER
// ============================================================================
export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/training" element={<TrainingPage />} />
            <Route path="/coverage" element={<CoveragePage />} />
            <Route path="/contact" element={<ContactPage />} />
            {/* Fallback route */}
            <Route path="*" element={<HomePage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}