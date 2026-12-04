import React from 'react';
import { ArrowUp, FileText } from 'lucide-react';
import { GithubIcon, LinkedinIcon, InstagramIcon } from './Icons';

const CURRENT_YEAR = new Date().getFullYear();

const SERVICE_DIRECTORY_GROUPS = [
  {
    title: 'Procurement & Tendering',
    links: [
      { label: 'Tender Management & Public Procurement', slug: 'tender-management-india', path: '/services/tender-management-india' },
      { label: 'Railway Tendering & IREPS Support', slug: 'railway-tender-ireps-support', path: '/services/railway-tender-ireps-support' }
    ]
  },
  {
    title: 'Software & Automation',
    links: [
      { label: 'Custom Software & Business Applications', slug: 'custom-software-development', path: '/services/custom-software-development' },
      { label: 'AI & Business Process Automation', slug: 'business-process-automation-ai', path: '/services/business-process-automation-ai' }
    ]
  },
  {
    title: 'Global Trade',
    links: [
      { label: 'Global B2B Trade & Sourcing', isGlobalTrade: true, path: '/global-trade-sourcing' }
    ]
  },
  {
    title: 'Engineering & Infrastructure',
    links: [
      { label: 'Solar Engineering & Equipment Sourcing', slug: 'solar-plant-sld-design-sourcing', path: '/services/solar-plant-sld-design-sourcing' },
      { label: 'Telecom & Enterprise Networking', slug: 'telecom-networking-solutions', path: '/services/telecom-networking-solutions' },
      { label: 'CCTV & Video Surveillance Systems', slug: 'cctv-vms-surveillance-solutions', path: '/services/cctv-vms-surveillance-solutions' },
      { label: 'Drone & UAV Solutions', slug: 'drone-uav-solutions', path: '/services/drone-uav-solutions' },
      { label: 'Engineering & Infrastructure Solutions', slug: 'engineering-infrastructure-solutions', path: '/services/engineering-infrastructure-solutions' }
    ]
  }
];

export default function Footer({ onNavigateService, onNavigateGlobalTrade }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderLink = (item) => (
    <li key={item.path}>
      <a
        href={item.path}
        onClick={(e) => {
          e.preventDefault();
          if (item.isGlobalTrade) {
            if (onNavigateGlobalTrade) onNavigateGlobalTrade();
          } else if (onNavigateService) {
            onNavigateService(item.slug);
          }
        }}
        className={`text-left hover:text-[#191C21] hover:underline cursor-pointer transition-colors block ${
          item.isGlobalTrade ? 'font-semibold text-[#B84C2A]' : ''
        }`}
      >
        {item.label}
      </a>
    </li>
  );

  return (
    <footer className="py-14 sm:py-16 bg-[#F4EFEA] border-t border-[#E6E0D5] text-[#5A606E] text-xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Row */}
        <div className="grid lg:grid-cols-12 gap-8 pb-10 border-b border-[#DFD7CB]">
          
          {/* Identity & Company Summary */}
          <div className="lg:col-span-3 space-y-3">
            <img
              src="/neudact-logo.png"
              alt="Neudact Engineers Logo"
              className="h-9 w-auto object-contain"
              width="180"
              height="40"
            />
            <p className="font-mono text-xs text-[#B84C2A]">
              Where Intelligence Meets Execution.
            </p>
            <p className="text-xs text-[#525966] max-w-sm leading-relaxed">
              Delivering precision engineering schematics, turnkey public procurement support, custom software architecture, and global B2B sourcing with complete delivery transparency.
            </p>
            <p className="font-mono text-[11px] text-[#7A8190] pt-1">
              Gurugram, Haryana, India (IST / UTC+5:30)
            </p>
          </div>

          {/* Categorized Service Directory: Explore Our Services */}
          <div className="lg:col-span-6 space-y-4 font-mono text-[11px]">
            <span className="text-[#191C21] font-semibold block uppercase tracking-wider">
              Explore Our Services
            </span>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-4">
                {SERVICE_DIRECTORY_GROUPS.slice(0, 3).map((group) => (
                  <div key={group.title} className="space-y-1.5">
                    <span className="text-[#191C21] font-semibold block text-[11px]">
                      {group.title}
                    </span>
                    <ul className="space-y-1 text-[#5A606E]">
                      {group.links.map(renderLink)}
                    </ul>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5">
                <span className="text-[#191C21] font-semibold block text-[11px]">
                  {SERVICE_DIRECTORY_GROUPS[3].title}
                </span>
                <ul className="space-y-1 text-[#5A606E]">
                  {SERVICE_DIRECTORY_GROUPS[3].links.map(renderLink)}
                </ul>
              </div>
            </div>
          </div>

          {/* Quick Direct Contacts & Profiles */}
          <div className="lg:col-span-3 space-y-2 font-mono text-[11px]">
            <span className="text-[#191C21] font-semibold block uppercase tracking-wider">
              Direct &amp; Verification
            </span>
            <ul className="space-y-1.5 text-[#5A606E]">
              <li>
                <a href="mailto:neudact@gmail.com" className="hover:text-[#191C21] underline underline-offset-2">
                  neudact@gmail.com
                </a>
              </li>
              <li>
                <a href="tel:+919354249637" className="hover:text-[#191C21]">
                  +91 93542 49637
                </a>
              </li>
              <li>
                <a
                  href="https://www.linkedin.com/in/shailinya-saxena-%F0%9F%87%AE%F0%9F%87%B3-270b35208"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Connect with Neudact Engineers on LinkedIn"
                  className="hover:text-[#191C21] inline-flex items-center gap-1.5"
                >
                  <LinkedinIcon className="w-3.5 h-3.5 text-[#0A66C2]" />
                  <span>LinkedIn Profile</span>
                </a>
              </li>
              <li>
                <a
                  href="https://www.instagram.com/neudact_engineers/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Follow Neudact Engineers on Instagram"
                  className="hover:text-[#191C21] inline-flex items-center gap-1.5"
                >
                  <InstagramIcon className="w-3.5 h-3.5 text-[#E1306C]" />
                  <span>Instagram (@neudact_engineers)</span>
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/ShailinyaSaxenaWorkSpace"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Neudact Engineers GitHub Repository"
                  className="hover:text-[#191C21] inline-flex items-center gap-1.5"
                >
                  <GithubIcon className="w-3.5 h-3.5 text-[#191C21]" />
                  <span>GitHub Repository</span>
                </a>
              </li>
              <li className="pt-1">
                <a
                  href="/Neudact_Engineers_Capabilities_Brochure.pdf"
                  download="Neudact_Engineers_Capabilities_Brochure.pdf"
                  className="inline-flex items-center gap-1.5 text-[#B84C2A] font-semibold hover:underline"
                  title="Download Neudact Capabilities Brochure (PDF)"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Neudact Capabilities Brochure (PDF)</span>
                </a>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Legal, Slogan & Scroll-to-Top */}
        <div className="pt-6 flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] text-[#7A8190]">
          <div>
            &copy; {CURRENT_YEAR} Neudact Engineers | Where Intelligence Meets Execution. All rights reserved.
          </div>

          <div className="flex items-center gap-4">
            <span className="hidden md:inline-block">Gurugram, Haryana, India</span>
            <button
              onClick={scrollToTop}
              className="inline-flex items-center gap-1 text-[#191C21] hover:text-[#B84C2A] transition-colors cursor-pointer"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
