import React, { useEffect } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  FileCheck2,
  FileText,
  Globe,
  Layers,
  Mail,
  ExternalLink,
  PackageCheck,
  Search,
  ShieldAlert,
  ShieldCheck,
  Ship,
  Users
} from 'lucide-react';
import { SITE_CONFIG } from '../config/siteConfig';

const PAGE_PATH = '/global-trade-sourcing';
const PAGE_META_TITLE = 'Global B2B Trade & Sourcing | Neudact Engineers';
const PAGE_META_DESCRIPTION =
  'Connecting verified domestic and international buyers with vetted suppliers across solar EPC, structural steel, and agricultural commodity markets through structured RFQs and HS-code product discovery.';

function VerticalBlueprintGraphic({ type }) {
  if (type === 'solar') {
    return (
      <svg
        viewBox="0 0 280 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24 rounded border border-[#EAE4D9] bg-[#FBF9F5] bg-blueprint-grid"
        role="img"
        aria-label="Solar EPC and Photovoltaic technical schematic"
      >
        <rect x="24" y="20" width="68" height="48" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
        <line x1="46" y1="20" x2="46" y2="68" stroke="#D5CEBE" strokeWidth="1" />
        <line x1="69" y1="20" x2="69" y2="68" stroke="#D5CEBE" strokeWidth="1" />
        <line x1="24" y1="36" x2="92" y2="36" stroke="#D5CEBE" strokeWidth="1" />
        <line x1="24" y1="52" x2="92" y2="52" stroke="#D5CEBE" strokeWidth="1" />
        <path d="M92 44H128" stroke="#B84C2A" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="128" y="26" width="44" height="36" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
        <path d="M138 44C142 36 146 52 150 44C154 36 158 52 162 44" stroke="#B84C2A" strokeWidth="1.4" />
        <path d="M172 44H208" stroke="#191C21" strokeWidth="1.5" />
        <rect x="208" y="24" width="48" height="40" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
        <circle cx="232" cy="44" r="9" stroke="#1A549E" strokeWidth="1.4" />
        <path d="M232 35V53M223 44H241" stroke="#1A549E" strokeWidth="1.2" />
        <text x="24" y="84" fill="#7A8190" fontSize="8" fontFamily="monospace">PV MODULES → INVERTER → BOS / GRID</text>
      </svg>
    );
  }

  if (type === 'almonds') {
    return (
      <svg
        viewBox="0 0 280 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-24 rounded border border-[#EAE4D9] bg-[#FBF9F5] bg-blueprint-grid"
        role="img"
        aria-label="Almonds and Dry Fruits bulk commodity grading schematic"
      >
        <path
          d="M54 22C38 28 32 48 44 62C54 74 70 68 74 52C78 36 68 18 54 22Z"
          stroke="#191C21"
          strokeWidth="1.5"
          fill="#FFFFFF"
        />
        <path d="M48 34C54 44 58 52 56 62" stroke="#B84C2A" strokeWidth="1.2" />
        <path d="M84 44H122" stroke="#B84C2A" strokeWidth="1.5" strokeDasharray="3 2" />
        <rect x="122" y="24" width="58" height="40" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
        <line x1="132" y1="36" x2="170" y2="36" stroke="#191C21" strokeWidth="1.2" />
        <line x1="132" y1="45" x2="162" y2="45" stroke="#D5CEBE" strokeWidth="1.2" />
        <line x1="132" y1="54" x2="156" y2="54" stroke="#D5CEBE" strokeWidth="1.2" />
        <path d="M180 44H208" stroke="#191C21" strokeWidth="1.5" />
        <rect x="208" y="24" width="48" height="40" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
        <path d="M222 45L229 52L243 37" stroke="#1E6B37" strokeWidth="1.6" />
        <text x="24" y="84" fill="#7A8190" fontSize="8" fontFamily="monospace">GRADE &amp; MOISTURE SPEC → PHYTOSANITARY</text>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 280 96"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-24 rounded border border-[#EAE4D9] bg-[#FBF9F5] bg-blueprint-grid"
      role="img"
      aria-label="Structural Steel I-beam and fabricated section blueprint"
    >
      <path
        d="M32 22H84V31H63V59H84V68H32V59H53V31H32V22Z"
        stroke="#191C21"
        strokeWidth="1.5"
        fill="#FFFFFF"
      />
      <path d="M92 45H124" stroke="#B84C2A" strokeWidth="1.5" strokeDasharray="3 2" />
      <polygon points="126,24 182,24 182,66 126,66" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
      <line x1="126" y1="24" x2="182" y2="66" stroke="#D5CEBE" strokeWidth="1.2" />
      <line x1="182" y1="24" x2="126" y2="66" stroke="#D5CEBE" strokeWidth="1.2" />
      <path d="M182 45H210" stroke="#191C21" strokeWidth="1.5" />
      <rect x="210" y="24" width="46" height="40" rx="2" stroke="#191C21" strokeWidth="1.5" fill="#FFFFFF" />
      <line x1="220" y1="36" x2="246" y2="36" stroke="#B84C2A" strokeWidth="1.4" />
      <line x1="220" y1="45" x2="246" y2="45" stroke="#191C21" strokeWidth="1.2" />
      <line x1="220" y1="54" x2="238" y2="54" stroke="#191C21" strokeWidth="1.2" />
      <text x="24" y="84" fill="#7A8190" fontSize="8" fontFamily="monospace">ASTM A36 / IS 2062 → MTC → PORT DISPATCH</text>
    </svg>
  );
}

export default function GlobalTradeSourcingPage({ onSelectService, onNavigateHome }) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });

    document.title = PAGE_META_TITLE;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', PAGE_META_DESCRIPTION);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `${SITE_CONFIG.url}${PAGE_PATH}`);
    }

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', PAGE_META_TITLE);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', PAGE_META_DESCRIPTION);

    const ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.setAttribute('content', `${SITE_CONFIG.url}${PAGE_PATH}`);

    if (document.head) {
      let scriptEl = document.getElementById('dynamic-page-jsonld');
      if (!scriptEl) {
        scriptEl = document.createElement('script');
        scriptEl.id = 'dynamic-page-jsonld';
        scriptEl.type = 'application/ld+json';
        document.head.appendChild(scriptEl);
      }
      scriptEl.textContent = JSON.stringify([
        {
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: 'Global B2B Trade & Sourcing',
          description: PAGE_META_DESCRIPTION,
          provider: {
            '@type': 'Organization',
            name: SITE_CONFIG.name,
            url: `${SITE_CONFIG.url}/`,
            logo: SITE_CONFIG.logo,
            telephone: SITE_CONFIG.phone,
            email: SITE_CONFIG.email,
            address: {
              '@type': 'PostalAddress',
              addressLocality: SITE_CONFIG.address.addressLocality,
              addressRegion: SITE_CONFIG.address.addressRegion,
              addressCountry: 'IN'
            }
          },
          areaServed: 'Worldwide',
          serviceType: 'Global B2B Trade & Sourcing Platform',
          url: `${SITE_CONFIG.url}${PAGE_PATH}`
        },
        {
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.url}/` },
            { '@type': 'ListItem', position: 2, name: 'Services', item: `${SITE_CONFIG.url}/#solutions` },
            { '@type': 'ListItem', position: 3, name: 'Global B2B Trade & Sourcing', item: `${SITE_CONFIG.url}${PAGE_PATH}` }
          ]
        }
      ]);
    }
  }, []);

  const handleInquiryRedirect = (serviceOptionLabel) => {
    if (onSelectService) {
      onSelectService(serviceOptionLabel);
    }
    onNavigateHome();
    setTimeout(() => {
      const contactEl = document.getElementById('contact');
      if (contactEl) {
        contactEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 150);
  };

  const capabilities = [
    {
      code: 'CAP 01',
      title: 'HS-Code-Based Product Discovery',
      status: 'Catalog Engine in Development · Manual Mapping Live',
      badgeClass: 'badge-partner',
      icon: Search,
      points: [
        'Product classification using Harmonized System (HS) codes',
        'Dynamic technical specifications for different product categories',
        'Bulk commodity and industrial product discovery',
        'Supplier capability and capacity mapping'
      ]
    },
    {
      code: 'CAP 02',
      title: 'Structured RFQ & Procurement',
      status: 'Assisted Workflows Live · Portal Automation Expanding',
      badgeClass: 'badge-direct',
      icon: ClipboardList,
      points: [
        'Bulk Request for Quotation (RFQ) submission',
        'Technical specification-based sourcing',
        'Multi-supplier quotation comparison',
        'Multi-round negotiations and counteroffers',
        'Proforma Invoice (PI) generation',
        'Incoterms-based trade requirements'
      ]
    },
    {
      code: 'CAP 03',
      title: 'Verified Supplier Network',
      status: 'Manual Vetting Live · Expiry Tracking in Roadmap',
      badgeClass: 'badge-sourced',
      icon: ShieldCheck,
      points: [
        'Supplier onboarding and business verification',
        'Trade licence and statutory document collection',
        'Technical certifications and product compliance records',
        'Supplier capacity and product capability assessment',
        'Document expiry tracking'
      ]
    },
    {
      code: 'CAP 04',
      title: 'International Trade & Logistics',
      status: 'Coordination Live · Payment Integrations in Roadmap',
      badgeClass: 'badge-partner',
      icon: Ship,
      points: [
        'EXW, FOB, CIF and DDP trade terms',
        'Destination port and shipment requirement capture',
        'Freight estimation and landed-cost calculations',
        'Cross-border payment provider integrations',
        'Support for bank LC-based transaction workflows'
      ]
    },
    {
      code: 'CAP 05',
      title: 'Trade Documentation & Compliance',
      status: 'Checklist Workflows Live · Automated Rules Expanding',
      badgeClass: 'badge-direct',
      icon: FileCheck2,
      points: [
        'HS-code-linked compliance requirements',
        'Product-specific certification records',
        'Export and import documentation workflows',
        'Country-specific statutory and regulatory checks',
        'Third-party inspection readiness'
      ]
    }
  ];

  const verticals = [
    {
      type: 'solar',
      code: 'VERTICAL 01',
      hsCodes: 'HS 854143 / 854142',
      title: 'Solar EPC & Photovoltaic Products',
      deliveryBadge: 'EPC & BoS Sourcing',
      description:
        'Bulk sourcing and engineering coordination for utility-scale, commercial, and industrial solar installations across India and export corridors.',
      items: [
        'TOPCon and Mono-PERC solar modules',
        'Solar inverters',
        'Balance of System (BoS) equipment',
        'DC cables and electrical components',
        'Solar plant engineering support'
      ]
    },
    {
      type: 'almonds',
      code: 'VERTICAL 02',
      hsCodes: 'HS 080212 / 080211',
      title: 'Almonds & Dry Fruits',
      deliveryBadge: 'Agricultural Commodities',
      description:
        'Specification-driven bulk procurement connecting importers, processors, and wholesale buyers with vetted agricultural exporters.',
      items: [
        'Shelled and in-shell almonds',
        'Bulk dry fruit sourcing',
        'Variety and grade specifications',
        'Moisture and quality requirements',
        'Phytosanitary and export documentation'
      ]
    },
    {
      type: 'steel',
      code: 'VERTICAL 03',
      hsCodes: 'HS 7216 / 7308',
      title: 'Structural Steel & Fabricated Components',
      deliveryBadge: 'Infrastructure & Fabrication',
      description:
        'Grade-verified procurement for EPC contractors, industrial plant builders, and heavy infrastructure fabrication projects.',
      items: [
        'Structural steel sections',
        'Beams, channels and angles',
        'Fabricated steel structures',
        'ASTM A36 and IS 2062 grades',
        'Mill Test Certificates and bulk logistics'
      ]
    }
  ];

  const processSteps = [
    {
      step: '01',
      label: 'DISCOVER',
      icon: Compass,
      description:
        'Buyers identify products and suppliers using HS codes, specifications and sourcing requirements.'
    },
    {
      step: '02',
      label: 'REQUEST',
      icon: ClipboardList,
      description:
        'Buyers submit structured bulk RFQs with quantities, technical requirements, destination and Incoterms.'
    },
    {
      step: '03',
      label: 'CONNECT',
      icon: Users,
      description:
        'The platform matches RFQs with relevant suppliers and facilitates quotations and negotiations.'
    },
    {
      step: '04',
      label: 'EXECUTE',
      icon: PackageCheck,
      description:
        'Buyers and suppliers coordinate documentation, inspections, payment arrangements and logistics.'
    }
  ];

  const targetCustomers = [
    'International importers and exporters',
    'Domestic bulk buyers',
    'Industrial procurement companies',
    'Solar EPC contractors and distributors',
    'Agricultural commodity traders',
    'Structural steel manufacturers and buyers',
    'Infrastructure contractors',
    'OEMs and industrial suppliers',
    'Wholesale distributors and sourcing agencies'
  ];

  return (
    <article className="pt-24 pb-20 sm:pt-32 sm:pb-28 bg-[#FBF9F5] text-[#191C21] font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Navigation Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#6A7180] pb-4 border-b border-[#EAE4D9]"
        >
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
            }}
            className="hover:text-[#191C21] transition-colors flex items-center gap-1 cursor-pointer"
          >
            <ArrowLeft className="w-3 h-3" />
            <span>Home</span>
          </a>
          <span>/</span>
          <a
            href="/#solutions"
            onClick={(e) => {
              e.preventDefault();
              onNavigateHome();
              setTimeout(() => {
                const el = document.getElementById('solutions');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }, 150);
            }}
            className="hover:text-[#191C21] transition-colors cursor-pointer"
          >
            Solutions
          </a>
          <span>/</span>
          <span className="text-[#191C21] font-medium">Global B2B Trade &amp; Sourcing</span>
        </nav>

        {/* 1. HERO SECTION */}
        <header className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-8 space-y-5">
            <div className="flex flex-wrap items-center gap-2.5">
              <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F2ECE3] border border-[#DDD7CC] text-[11px] font-mono font-medium text-[#B84C2A]">
                <Globe className="w-3.5 h-3.5" />
                <span>GLOBAL B2B TRADE &amp; SOURCING</span>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded badge-sourced font-medium">
                Managed Sourcing + Platform Rollout
              </span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-[54px] font-medium tracking-tight text-[#191C21] leading-[1.1]">
              Connecting Global Buyers with Trusted Suppliers.
            </h1>

            <p className="text-base sm:text-lg text-[#525966] leading-relaxed max-w-3xl">
              An intelligent B2B trade and sourcing platform designed to simplify bulk procurement, supplier discovery and cross-border trade. We connect verified buyers with vetted suppliers across industrial, infrastructure and agricultural commodity markets through structured RFQs, technical specifications and trade-ready workflows.
            </p>

            {/* Primary CTAs */}
            <div className="pt-2 flex flex-wrap items-center gap-3.5">
              <button
                onClick={() => handleInquiryRedirect('Global B2B Trade & Sourcing (Buyer Inquiry)')}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-sans text-xs font-semibold text-white bg-[#191C21] hover:bg-[#303642] transition-colors shadow-sm cursor-pointer"
              >
                <span>Discuss Your Requirement</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#B84C2A]" />
              </button>

              <button
                onClick={() => handleInquiryRedirect('Global B2B Trade & Sourcing (Supplier Onboarding)')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded font-sans text-xs font-semibold text-[#191C21] bg-white hover:bg-[#F2ECE3] border border-[#DDD7CC] transition-colors cursor-pointer"
              >
                <span>Become a Supplier</span>
              </button>

              <a
                href="/Neudact_Engineers_Capabilities_Brochure.pdf"
                download="Neudact_Engineers_Capabilities_Brochure.pdf"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#575D6A] hover:text-[#B84C2A] transition-colors"
                title="Download Neudact Engineers Capabilities Brochure (PDF)"
              >
                <FileText className="w-3.5 h-3.5 text-[#B84C2A]" />
                <span className="underline underline-offset-4">Trade &amp; Engineering Dossier (PDF)</span>
              </a>
            </div>
          </div>

          {/* Right Summary Docket Card */}
          <div className="lg:col-span-4 p-6 bg-white border border-[#E0D8CB] rounded-lg space-y-4 shadow-[0_6px_24px_rgba(25,28,33,0.04)]">
            <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DF] font-mono text-[11px]">
              <span className="font-bold text-[#191C21]">PROCUREMENT SCOPE</span>
              <span className="text-[#B84C2A] font-semibold">B2B ONLY</span>
            </div>

            <div className="space-y-3 text-xs font-mono">
              <div className="flex items-center justify-between">
                <span className="text-[#7A8190]">Classification:</span>
                <span className="text-[#191C21] font-medium">HS-Code Driven</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7A8190]">Incoterms:</span>
                <span className="text-[#191C21] font-medium">EXW / FOB / CIF / DDP</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7A8190]">Order Mode:</span>
                <span className="text-[#191C21] font-medium">Bulk RFQs &amp; Proforma (PI)</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-[#7A8190]">Primary Verticals:</span>
                <span className="text-[#191C21] font-medium">Solar, Steel, Agri</span>
              </div>
            </div>

            <div className="pt-3 border-t border-[#EFE9DF] text-[11px] text-[#575D6A] leading-relaxed">
              Structured B2B procurement &amp; cross-border sourcing coordination — not a consumer retail marketplace.
            </div>
          </div>
        </header>

        {/* 2. PLATFORM OVERVIEW & STAGE DISCLOSURE */}
        <section className="p-6 sm:p-8 bg-[#F4EFEA] border border-[#DDD5C7] rounded-lg space-y-6">
          <div className="grid lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-5 space-y-2">
              <span className="docket text-[#B84C2A] block">01 · Platform Overview</span>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#191C21]">
                Built for Technical &amp; Commercial Procurement Discipline
              </h2>
            </div>
            <div className="lg:col-span-7 space-y-3 text-sm text-[#3E4554] leading-relaxed">
              <p>
                Industrial contractors, EPC companies, and commodity importers rarely struggle from a lack of online listings—they struggle with unverified suppliers, incomplete technical specifications, mismatched HS-code documentation, and opaque landed costs.
              </p>
              <p>
                Neudact Engineers extends our tender compliance and engineering coordination expertise into structured B2B trade and sourcing. Every RFQ captures technical grades, packaging standards, Incoterms, and inspection expectations upfront before quotations are compared.
              </p>
            </div>
          </div>

          {/* Transparent Rollout Status Disclosure */}
          <div className="grid md:grid-cols-2 gap-4 pt-4 border-t border-[#DFD7CB]">
            <div className="p-4 bg-white border border-[#DDD5C7] rounded space-y-1.5">
              <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded badge-direct font-medium">
                Available Today · Managed Sourcing
              </span>
              <p className="text-xs text-[#525966] leading-relaxed pt-1">
                Assisted bulk RFQ preparation, HS-code classification checks, specification-matched supplier identification, multi-vendor quote comparison, and documentation coordination are actively handled by Neudact Engineers&apos; procurement desk.
              </p>
            </div>

            <div className="p-4 bg-white border border-[#DDD5C7] rounded space-y-1.5">
              <span className="inline-block text-[10px] font-mono px-2 py-0.5 rounded badge-partner font-medium">
                In Active Development · Platform Modules
              </span>
              <p className="text-xs text-[#525966] leading-relaxed pt-1">
                Self-serve digital portal modules—including automated HS-code catalog indexing, digital supplier document expiry alerts, integrated landed-cost calculators, and automated cross-border payment/LC workflow integrations—are currently under phased development.
              </p>
            </div>
          </div>
        </section>

        {/* 3. CORE CAPABILITIES */}
        <section id="capabilities" className="space-y-8 scroll-mt-20">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded bg-[#F2ECE3] border border-[#DDD7CC] text-[11px] font-mono font-medium text-[#B84C2A]">
              <Layers className="w-3.5 h-3.5" />
              <span>CORE CAPABILITIES</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#191C21]">
              End-to-End B2B Trade &amp; Sourcing Architecture
            </h2>
            <p className="text-sm sm:text-base text-[#525966] leading-relaxed">
              Five structured capability pillars governing product classification, RFQ execution, supplier vetting, cross-border logistics, and statutory documentation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => {
              const IconComponent = cap.icon;
              return (
                <div
                  key={cap.code}
                  className="p-6 bg-white border border-[#E0D8CB] rounded-lg depth-card flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-2 border-b border-[#EFE9DF]">
                      <span className="font-mono text-[11px] font-bold text-[#B84C2A]">
                        {cap.code}
                      </span>
                      <IconComponent className="w-4 h-4 text-[#191C21]" />
                    </div>

                    <h3 className="font-serif text-xl font-medium text-[#191C21]">
                      {cap.title}
                    </h3>

                    <ul className="space-y-2 text-xs text-[#525966] pt-1">
                      {cap.points.map((point, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#1E6B37] shrink-0 mt-0.5" />
                          <span className="leading-relaxed">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-3 border-t border-[#EFE9DF]">
                    <span className={`inline-block text-[10px] font-mono px-2 py-0.5 rounded font-medium ${cap.badgeClass}`}>
                      {cap.status}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 4. INITIAL PRODUCT VERTICALS */}
        <section id="verticals" className="space-y-8 scroll-mt-20">
          <div className="max-w-3xl space-y-3">
            <span className="docket text-[#B84C2A] block">03 · Commodity &amp; Industrial Focus</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#191C21]">
              Initial Product Verticals
            </h2>
            <p className="text-sm sm:text-base text-[#525966] leading-relaxed">
              Structured around high-demand infrastructure, renewable energy, and bulk agricultural commodity categories where grade verification and trade compliance determine execution success.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {verticals.map((vert) => (
              <div
                key={vert.code}
                className="p-6 bg-white border border-[#E0D8CB] rounded-lg depth-card flex flex-col justify-between space-y-5"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[11px] font-bold text-[#B84C2A]">
                      {vert.code}
                    </span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#F2ECE3] border border-[#DDD7CC] text-[#191C21] font-semibold">
                      {vert.hsCodes}
                    </span>
                  </div>

                  <VerticalBlueprintGraphic type={vert.type} />

                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#7A8190] block">
                      {vert.deliveryBadge}
                    </span>
                    <h3 className="font-serif text-xl font-medium text-[#191C21]">
                      {vert.title}
                    </h3>
                    <p className="text-xs text-[#6A7180] leading-relaxed">
                      {vert.description}
                    </p>
                  </div>

                  <ul className="space-y-1.5 pt-2 border-t border-[#EFE9DF] text-xs text-[#525966]">
                    {vert.items.map((item, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#B84C2A] mt-1.5 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#EFE9DF]">
                  <button
                    onClick={() => handleInquiryRedirect('Global B2B Trade & Sourcing (Buyer Inquiry)')}
                    className="w-full py-2 px-3 rounded font-mono text-xs font-medium text-[#191C21] bg-[#FAF7F2] hover:bg-[#F2ECE3] border border-[#DDD7CC] inline-flex items-center justify-between transition-colors cursor-pointer"
                  >
                    <span>Submit Bulk RFQ ({vert.hsCodes})</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#B84C2A]" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. HOW THE PLATFORM WORKS */}
        <section id="how-it-works" className="p-6 sm:p-10 bg-white border border-[#E0D8CB] rounded-lg space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="docket text-[#B84C2A] block">04 · Execution Workflow</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#191C21]">
              How the Platform Works
            </h2>
            <p className="text-sm text-[#525966] leading-relaxed">
              A four-stage procurement workflow designed for clarity from HS-code discovery to documented shipment execution.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {processSteps.map((item) => {
              const StepIcon = item.icon;
              return (
                <div
                  key={item.step}
                  className="p-5 bg-[#FAF8F5] border border-[#E0D8CB] rounded space-y-3"
                >
                  <div className="flex items-center justify-between pb-2.5 border-b border-[#EAE4D9]">
                    <span className="font-mono text-xs font-bold text-[#B84C2A]">
                      {item.step}. {item.label}
                    </span>
                    <StepIcon className="w-4 h-4 text-[#191C21]" />
                  </div>
                  <p className="text-xs text-[#525966] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6 & 7. BUYER BENEFITS, SUPPLIER BENEFITS & TARGET CUSTOMERS */}
        <section className="space-y-8">
          <div className="max-w-3xl space-y-2">
            <span className="docket text-[#B84C2A] block">05 · Value for Trade Participants</span>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-[#191C21]">
              Built for Buyers &amp; Vetted Suppliers
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Buyer Benefits */}
            <div className="p-6 sm:p-7 bg-white border border-[#E0D8CB] rounded-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DF]">
                <h3 className="font-serif text-xl font-medium text-[#191C21]">
                  For Domestic &amp; International Buyers
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded badge-direct font-medium">
                  Buyer Workflows
                </span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#525966]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E6B37] shrink-0 mt-0.5" />
                  <span>Specification-first RFQ intake ensuring comparable apples-to-apples supplier quotes.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E6B37] shrink-0 mt-0.5" />
                  <span>Preliminary verification of trade licences, manufacturing capacity, and compliance documentation.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E6B37] shrink-0 mt-0.5" />
                  <span>Clear visibility into EXW, FOB, CIF, and DDP landed-cost assumptions before commitment.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1E6B37] shrink-0 mt-0.5" />
                  <span>Support for Mill Test Certificates (MTC), phytosanitary records, and third-party inspection readiness.</span>
                </li>
              </ul>
            </div>

            {/* Supplier Benefits */}
            <div className="p-6 sm:p-7 bg-white border border-[#E0D8CB] rounded-lg space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-[#EFE9DF]">
                <h3 className="font-serif text-xl font-medium text-[#191C21]">
                  For Manufacturers, Exporters &amp; Suppliers
                </h3>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded badge-partner font-medium">
                  Supplier Onboarding
                </span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-[#525966]">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A549E] shrink-0 mt-0.5" />
                  <span>Receive structured bulk inquiries matched directly to your HS codes, grades, and production capacity.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A549E] shrink-0 mt-0.5" />
                  <span>Eliminate unqualified retail leads—engage exclusively with serious B2B procurement teams.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A549E] shrink-0 mt-0.5" />
                  <span>Standardized Proforma Invoice (PI), multi-round negotiation, and LC documentation coordination.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#1A549E] shrink-0 mt-0.5" />
                  <span>Verified technical and statutory credential profile building trust with cross-border buyers.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Target Customers Band */}
          <div className="p-6 bg-[#F4EFEA]/80 border border-[#DDD7CC] rounded-lg space-y-3">
            <span className="font-mono text-[11px] font-bold text-[#7A8190] uppercase tracking-wider block">
              Target B2B Organizations Served
            </span>
            <div className="flex flex-wrap gap-2">
              {targetCustomers.map((customer) => (
                <span
                  key={customer}
                  className="px-3 py-1.5 rounded bg-white border border-[#D5CEBE] text-xs font-mono text-[#191C21]"
                >
                  {customer}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* 8. TRADE & COMPLIANCE CAPABILITIES */}
        <section className="p-6 sm:p-8 bg-white border border-[#E0D8CB] rounded-lg space-y-5">
          <div className="space-y-2">
            <span className="docket text-[#B84C2A] block">06 · Governance &amp; Compliance</span>
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#191C21]">
              Trade Documentation &amp; Compliance Readiness
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 text-xs text-[#525966] leading-relaxed">
            <div className="p-4 bg-[#FAF8F5] border border-[#EAE4D9] rounded space-y-1.5">
              <span className="font-mono text-[11px] font-bold text-[#191C21] block">
                HS-CODE STATUTORY CHECKS
              </span>
              <p>
                Every commodity classification links to destination-specific import/export requirements, customs tariff mapping, and mandatory product test records.
              </p>
            </div>
            <div className="p-4 bg-[#FAF8F5] border border-[#EAE4D9] rounded space-y-1.5">
              <span className="font-mono text-[11px] font-bold text-[#191C21] block">
                QUALITY &amp; INSPECTION READINESS
              </span>
              <p>
                Structured support for pre-dispatch third-party inspections, moisture and grade sampling, and verified Mill Test Certificate (MTC) archiving.
              </p>
            </div>
            <div className="p-4 bg-[#FAF8F5] border border-[#EAE4D9] rounded space-y-1.5">
              <span className="font-mono text-[11px] font-bold text-[#191C21] block">
                BANK LC &amp; INCOTERMS CLARITY
              </span>
              <p>
                Workflow support designed around bank Letter of Credit (LC) documentation checklists and standardized EXW, FOB, CIF, and DDP risk allocation.
              </p>
            </div>
          </div>

          <div className="p-4 rounded bg-[#FAF2EC] border border-[#EDD2BE] text-xs text-[#A34E1A] flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="leading-relaxed">
              <strong>Transparency Notice:</strong> Neudact Engineers acts as a B2B trade sourcing platform and procurement coordination partner. All transactions remain subject to bilateral commercial contracts, statutory export/import regulations, and independent buyer/supplier due diligence.
            </p>
          </div>
        </section>

        {/* 9. CONVERSION & CONTACT CTA */}
        <section className="p-8 sm:p-10 rounded-lg bg-[#191C21] text-white space-y-5">
          <div className="space-y-2 max-w-3xl">
            <span className="text-[11px] font-mono font-bold text-[#B84C2A] uppercase tracking-wider block">
              Initiate Sourcing or Onboarding
            </span>
            <h2 className="font-serif text-2xl sm:text-4xl font-medium leading-tight">
              Looking to Source Products or Expand Your Supplier Network?
            </h2>
            <p className="text-xs sm:text-sm text-[#A5ACB9] leading-relaxed">
              Connect with Neudact Engineers to discuss your sourcing requirements, supplier onboarding or bulk procurement opportunities.
            </p>
          </div>

          <div className="pt-2 flex flex-wrap items-center gap-3">
            <button
              onClick={() => handleInquiryRedirect('Global B2B Trade & Sourcing (Buyer Inquiry)')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-sans text-xs font-semibold text-[#191C21] bg-white hover:bg-[#F2ECE3] transition-colors cursor-pointer"
            >
              <span>Discuss Your Requirement</span>
              <ArrowRight className="w-3.5 h-3.5 text-[#B84C2A]" />
            </button>

            <button
              onClick={() => handleInquiryRedirect('Global B2B Trade & Sourcing (Supplier Onboarding)')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded font-sans text-xs font-semibold text-white bg-[#B84C2A] hover:bg-[#A14122] transition-colors cursor-pointer"
            >
              <span>Become a Supplier</span>
            </button>

            <a
              href="mailto:neudact@gmail.com"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded font-mono text-xs text-[#E6E0D5] border border-[#3A4150] hover:bg-[#2A303C] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#B84C2A]" />
              <span>neudact@gmail.com</span>
            </a>

            <a
              href="https://wa.me/919354249637"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded font-mono text-xs text-emerald-400 border border-[#3A4150] hover:bg-[#2A303C] transition-colors"
            >
              <span>WhatsApp: +91 93542 49637</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </section>
      </div>
    </article>
  );
}
